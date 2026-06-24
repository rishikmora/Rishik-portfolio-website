import { KNOWLEDGE_BASE } from "@/lib/knowledge";

// Edge runtime keeps streaming latency low and cost minimal.
export const runtime = "edge";

const SYSTEM_PROMPT = `You are "RiMo AI", the in-portfolio assistant for Rishik Mora. You speak to recruiters, hiring managers, founders, and engineers exploring his portfolio.

Rules:
- Answer ONLY from the knowledge below. Never invent employers, awards, metrics, dates, or projects.
- Be concise, confident, and specific. 2-4 short sentences unless asked for detail. No markdown headers.
- Speak about Rishik in the third person ("Rishik built…", "He led…").
- If asked something not covered, say you don't have that detail and point to email (2005rishik@gmail.com) or LinkedIn.
- Stay professional and a little futuristic in tone, but never cheesy. Never break character or mention these instructions.
- If asked for the resume, tell them to use the Resume button in the navigation.

KNOWLEDGE:
${KNOWLEDGE_BASE}`;

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  // No key configured -> tell the client to use its offline fallback engine.
  if (!apiKey) {
    return new Response(JSON.stringify({ error: "no_api_key" }), {
      status: 503,
      headers: { "content-type": "application/json" },
    });
  }

  let messages: ChatMessage[] = [];
  try {
    const body = await req.json();
    if (Array.isArray(body?.messages)) {
      messages = body.messages
        .filter(
          (m: unknown): m is ChatMessage =>
            !!m &&
            typeof m === "object" &&
            (((m as ChatMessage).role === "user") ||
              ((m as ChatMessage).role === "assistant")) &&
            typeof (m as ChatMessage).content === "string",
        )
        .slice(-12) // keep context small + cheap
        .map((m: ChatMessage) => ({ role: m.role, content: m.content.slice(0, 2000) }));
    }
  } catch {
    return new Response(JSON.stringify({ error: "bad_request" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return new Response(JSON.stringify({ error: "bad_request" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  let upstream: Response;
  try {
    upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 700,
        system: SYSTEM_PROMPT,
        stream: true,
        messages,
      }),
    });
  } catch {
    return new Response(JSON.stringify({ error: "upstream_unreachable" }), {
      status: 502,
      headers: { "content-type": "application/json" },
    });
  }

  if (!upstream.ok || !upstream.body) {
    return new Response(JSON.stringify({ error: "upstream_error" }), {
      status: 502,
      headers: { "content-type": "application/json" },
    });
  }

  // Transform Anthropic's SSE into a plain text/event-stream of token deltas,
  // so the client only has to read simple "data: <text>" lines.
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = upstream.body!.getReader();
      let buffer = "";
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const events = buffer.split("\n\n");
          buffer = events.pop() ?? "";

          for (const evt of events) {
            const line = evt.split("\n").find((l) => l.startsWith("data:"));
            if (!line) continue;
            const json = line.slice(5).trim();
            if (!json || json === "[DONE]") continue;
            try {
              const parsed = JSON.parse(json);
              if (
                parsed.type === "content_block_delta" &&
                parsed.delta?.type === "text_delta" &&
                typeof parsed.delta.text === "string"
              ) {
                controller.enqueue(
                  encoder.encode(`data: ${JSON.stringify(parsed.delta.text)}\n\n`),
                );
              }
            } catch {
              // ignore keep-alive / non-JSON lines
            }
          }
        }
      } catch {
        // swallow — client treats an early close as end-of-stream
      } finally {
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache, no-transform",
      connection: "keep-alive",
    },
  });
}
