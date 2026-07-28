"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Bot, Download, Loader2, Mic, MicOff, Sparkles, X } from "lucide-react";
import { SUGGESTED_PROMPTS, offlineAnswer, RESUME_URL } from "@/lib/knowledge";
import { useAudio } from "@/components/audio/audio-provider";
import { useVoice } from "@/components/audio/voice-provider";

type Msg = { id: string; role: "user" | "assistant"; content: string };

const GREETING =
  "Hi — I'm RiMo AI, Rishik's portfolio assistant. Ask me about his AI projects, internship, stack, or why he'd be a strong hire.";

function uid() {
  return Math.random().toString(36).slice(2);
}

export function AIAssistantWidget() {
  const { play } = useAudio();
  const { voiceEnabled, sttSupported, status, speak, startListening, stopListening } = useVoice();
  const listening = status === "listening";
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Msg[]>([
    { id: "greeting", role: "assistant", content: GREETING },
  ]);
  const [input, setInput] = React.useState("");
  const [streaming, setStreaming] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = React.useCallback(() => {
    requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }, []);

  React.useEffect(() => {
    if (open) scrollToBottom();
  }, [messages, open, scrollToBottom]);

  // Stream from the Claude route; gracefully fall back to the offline engine.
  const ask = React.useCallback(
    async (question: string) => {
      const q = question.trim();
      if (!q || streaming) return;

      play("click");
      const userMsg: Msg = { id: uid(), role: "user", content: q };
      const assistantId = uid();
      const history = [...messages, userMsg].filter((m) => m.id !== "greeting");

      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: assistantId, role: "assistant", content: "" },
      ]);
      setInput("");
      setStreaming(true);

      // Mirror of the streamed reply, kept locally so it can be spoken once the
      // response is complete (reading state back out would race the stream).
      let reply = "";

      const setAssistant = (updater: (prev: string) => string) =>
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, content: updater(m.content) } : m)),
        );

      const typeOut = async (text: string) => {
        // Smoothly reveal fallback text so it feels live too.
        reply = text;
        const words = text.split(" ");
        for (let i = 0; i < words.length; i += 1) {
          setAssistant((prev) => (prev ? prev + " " : "") + words[i]);
          scrollToBottom();
          await new Promise((r) => setTimeout(r, 18));
        }
      };

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            messages: history.map((m) => ({ role: m.role, content: m.content })),
          }),
        });

        if (!res.ok || !res.body) {
          await typeOut(offlineAnswer(q));
          play("success");
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let got = false;

        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split("\n\n");
          buffer = events.pop() ?? "";
          for (const evt of events) {
            const line = evt.split("\n").find((l) => l.startsWith("data:"));
            if (!line) continue;
            const data = line.slice(5).trim();
            if (data === "[DONE]") continue;
            try {
              const text = JSON.parse(data) as string;
              got = true;
              reply += text;
              setAssistant((prev) => prev + text);
              scrollToBottom();
            } catch {
              /* ignore */
            }
          }
        }

        if (!got) await typeOut(offlineAnswer(q));
        play("success");
      } catch {
        await typeOut(offlineAnswer(q));
      } finally {
        setStreaming(false);
        if (voiceEnabled) speak(reply);
        requestAnimationFrame(() => inputRef.current?.focus());
      }
    },
    [messages, streaming, play, scrollToBottom, voiceEnabled, speak],
  );

  const toggleOpen = () => {
    setOpen((v) => {
      play(v ? "close" : "open");
      return !v;
    });
  };

  return (
    <div
      className="fixed bottom-5 right-4 z-40 sm:right-5"
      style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
    >
      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-label="RiMo AI assistant"
            className="mb-3 flex h-[min(34rem,calc(100dvh-7rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border-[3px] border-border bg-card shadow-brutal-xl"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b-[3px] border-border bg-pop-coral px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-9 w-9 rotate-[-6deg] items-center justify-center rounded-lg border-[3px] border-border bg-card shadow-brutal-sm">
                  <Bot className="h-4 w-4 text-foreground" aria-hidden="true" />
                  <span className="absolute -right-1 -top-1 flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pop-lime" />
                    <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-border bg-pop-lime" />
                  </span>
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-pop-ink">RiMo AI</p>
                  <p className="text-[11px] font-semibold text-pop-ink/70">Ask about Rishik</p>
                </div>
              </div>
              <button
                type="button"
                className="rounded-md border-[3px] border-border bg-card p-1.5 text-foreground shadow-brutal-sm transition hover:bg-pop-marigold"
                onClick={toggleOpen}
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m) => (
                <MessageBubble key={m.id} msg={m} streaming={streaming} />
              ))}

              {/* Suggested prompts (only before the first user turn) */}
              {messages.length === 1 ? (
                <div className="space-y-1.5 pt-1">
                  {SUGGESTED_PROMPTS.slice(0, 6).map((p, i) => (
                    <motion.button
                      key={p}
                      type="button"
                      onClick={() => ask(p)}
                      className="block w-full rounded-lg border border-border bg-muted/40 px-3 py-2 text-left text-[13px] text-muted-foreground transition hover:border-border hover:bg-pop-lime hover:text-foreground"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.06 }}
                    >
                      {p}
                    </motion.button>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Resume quick action */}
            <a
              href={RESUME_URL}
              download
              onClick={() => play("click")}
              className="mx-4 mb-2 flex items-center justify-center gap-2 rounded-lg border border-border bg-pop-lime px-3 py-2 text-[13px] font-semibold text-foreground transition hover:bg-pop-lime"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download résumé
            </a>

            {/* Composer */}
            <div className="border-t border-border bg-muted/20 p-3">
              <div className="flex items-end gap-2 rounded-xl border border-border bg-muted/50 px-3 py-2 focus-within:border-border">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      ask(input);
                    }
                  }}
                  rows={1}
                  placeholder={listening ? "Listening…" : "Ask anything about Rishik…"}
                  className="max-h-24 flex-1 resize-none bg-transparent text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
                  aria-label="Message"
                />

                {/* Dictation. Chromium-only API, so the control is hidden rather
                    than shown-and-broken everywhere else. */}
                {sttSupported ? (
                  <button
                    type="button"
                    onClick={() =>
                      listening
                        ? stopListening()
                        : startListening((transcript) => {
                            setInput(transcript);
                            void ask(transcript);
                          })
                    }
                    disabled={streaming}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border text-foreground transition disabled:opacity-40 ${
                      listening ? "bg-pop-cyan" : "bg-card hover:bg-pop-marigold"
                    }`}
                    aria-label={listening ? "Stop listening" : "Ask by voice"}
                    aria-pressed={listening}
                  >
                    {listening ? (
                      <MicOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Mic className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={() => ask(input)}
                  disabled={!input.trim() || streaming}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-pop-lime text-foreground transition hover:bg-pop-marigold disabled:opacity-40"
                  aria-label="Send message"
                >
                  {streaming ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Launcher */}
      <motion.button
        type="button"
        onClick={toggleOpen}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.94 }}
        className="group flex items-center gap-2 rounded-full border-[3px] border-border bg-pop-coral py-3 pl-3 pr-4 text-pop-ink shadow-brutal-lg transition hover:bg-pop-lime"
        aria-label="Open RiMo AI assistant"
        aria-expanded={open}
      >
        <span className="relative flex h-8 w-8 rotate-[-6deg] items-center justify-center rounded-full border-[3px] border-border bg-card shadow-brutal-sm transition-transform group-hover:rotate-0">
          <Sparkles className="h-4 w-4 text-foreground" aria-hidden="true" />
        </span>
        <span className="font-display text-sm font-bold">
          Ask Rishik AI
        </span>
      </motion.button>
    </div>
  );
}

function MessageBubble({ msg, streaming }: { msg: Msg; streaming: boolean }) {
  const isUser = msg.role === "user";
  const empty = msg.content.length === 0;

  return (
    <motion.div
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
          isUser
            ? "border border-border bg-pop-lime text-foreground"
            : "border border-border bg-muted/40 text-foreground/85"
        }`}
      >
        {empty && streaming ? (
          <span className="flex items-center gap-1 py-0.5" aria-label="Thinking">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-pop-coral"
                animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
              />
            ))}
          </span>
        ) : (
          <span className="whitespace-pre-wrap">{msg.content}</span>
        )}
      </div>
    </motion.div>
  );
}
