// Contact intake. Receives messages from the site's contact form and delivers
// them to Rishik's inbox via Resend's REST API (called over fetch so there's no
// extra dependency and this stays Edge-compatible like the other routes).
//
// If RESEND_API_KEY isn't set, this responds 503 with { configured: false } and
// the client quietly falls back to EmailJS, then to a mailto: draft — so the
// form never dead-ends for a visitor.

export const runtime = "edge";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || "2005rishik@gmail.com";
// Resend's shared onboarding sender works with zero DNS setup, but only
// delivers to the account owner's own address — which is exactly this use case.
// Point CONTACT_FROM_EMAIL at a verified domain sender once you have one.
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

const LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 160 },
  message: { min: 10, max: 4000 },
};

// Deliberately loose — the goal is catching typos, not policing valid addresses.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Simple sliding-window throttle. Module scope lives as long as the isolate, so
// this is a speed bump against casual spam rather than a hard guarantee.
const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };
const hits = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((at) => now - at < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(key, recent);

  // Keep the map from growing without bound across a long-lived isolate.
  if (hits.size > 5000) {
    for (const [ip, stamps] of hits) {
      if (stamps.every((at) => now - at >= RATE_LIMIT.windowMs)) hits.delete(ip);
    }
  }

  return recent.length > RATE_LIMIT.max;
}

function json(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

// Strip anything that could break out of a header and forge extra ones.
function headerSafe(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return json(
      { ok: false, configured: false, error: "Server email delivery isn't configured." },
      503,
    );
  }

  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: "Malformed request body." }, 400);
  }

  // Bots happily fill hidden fields. Accept silently so they don't learn why.
  if (clean(payload.honeypot, 200)) {
    return json({ ok: true, skipped: true }, 200);
  }

  const name = clean(payload.name, LIMITS.name.max);
  const email = clean(payload.email, LIMITS.email.max);
  const message = clean(payload.message, LIMITS.message.max);

  if (name.length < LIMITS.name.min) {
    return json({ ok: false, error: "Please enter your name." }, 400);
  }
  if (!EMAIL_PATTERN.test(email)) {
    return json({ ok: false, error: "That email address doesn't look right." }, 400);
  }
  if (message.length < LIMITS.message.min) {
    return json({ ok: false, error: "Tell me a little more — a sentence or two." }, 400);
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return json(
      { ok: false, error: "That's a lot of messages — try again in a few minutes." },
      429,
    );
  }

  const safeName = headerSafe(name);
  const safeEmail = headerSafe(email);

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        // Hitting reply in the inbox goes straight back to the visitor.
        reply_to: safeEmail,
        subject: `Portfolio message from ${safeName}`,
        text: `${message}\n\n— ${safeName} <${safeEmail}>\nSent from the portfolio contact form.`,
        html: `
          <div style="font-family:ui-sans-serif,system-ui,sans-serif;line-height:1.6;color:#1a1712">
            <h2 style="margin:0 0 4px;font-size:18px">New portfolio message</h2>
            <p style="margin:0 0 16px;color:#6b665c;font-size:13px">
              ${escapeHtml(safeName)} &lt;${escapeHtml(safeEmail)}&gt;
            </p>
            <div style="white-space:pre-wrap;border-left:3px solid #ff5e3a;padding-left:14px">
              ${escapeHtml(message)}
            </div>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Resend rejected the message:", response.status, detail);
      return json({ ok: false, error: "The mail service rejected that message." }, 502);
    }

    return json({ ok: true }, 200);
  } catch (error) {
    console.error("Contact delivery failed:", error);
    return json({ ok: false, error: "Couldn't reach the mail service." }, 502);
  }
}
