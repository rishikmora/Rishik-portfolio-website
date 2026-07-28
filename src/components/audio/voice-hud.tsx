"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Mic, Radio, X } from "lucide-react";
import { useVoice } from "@/components/audio/voice-provider";

const BAR_COUNT = 14;

/**
 * Centred HUD that appears only while the assistant is speaking or listening.
 *
 * The caption is not decoration: synthesized speech is inaccessible to anyone
 * who is deaf, has audio muted, or is on a browser without synthesis, so the
 * spoken line is always mirrored as text.
 */
export function VoiceHUD() {
  const { status, caption, interim, stopSpeaking, stopListening } = useVoice();
  const active = status !== "idle";
  const listening = status === "listening";
  const text = listening ? interim : caption;

  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          className="pointer-events-none fixed inset-x-0 bottom-24 z-40 flex justify-center px-4"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="pointer-events-auto flex max-w-[min(34rem,calc(100vw-2rem))] items-center gap-3 rounded-2xl border-[3px] border-border bg-card px-4 py-3 shadow-brutal-xl"
            role="status"
            aria-live="polite"
          >
            <span
              className={`flex h-10 w-10 shrink-0 rotate-[-6deg] items-center justify-center rounded-lg border-[3px] border-border shadow-brutal-sm ${
                listening ? "bg-pop-cyan" : "bg-pop-coral"
              }`}
              aria-hidden="true"
            >
              {listening ? (
                <Mic className="h-5 w-5 text-pop-ink" />
              ) : (
                <Radio className="h-5 w-5 text-pop-ink" />
              )}
            </span>

            {/* Waveform — purely decorative motion, driven off the status only. */}
            <span className="flex h-8 shrink-0 items-end gap-[3px]" aria-hidden="true">
              {Array.from({ length: BAR_COUNT }, (_, i) => (
                <motion.span
                  key={i}
                  className={`w-[3px] rounded-full ${listening ? "bg-pop-cyan" : "bg-pop-coral"}`}
                  animate={{ height: ["18%", "100%", "34%", "76%", "18%"] }}
                  transition={{
                    duration: 1.1 + (i % 4) * 0.16,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.05,
                  }}
                />
              ))}
            </span>

            <p className="min-w-0 flex-1 text-[13px] font-semibold leading-5 text-foreground">
              {text || (listening ? "Listening…" : "Speaking…")}
            </p>

            <button
              type="button"
              onClick={listening ? stopListening : stopSpeaking}
              className="shrink-0 rounded-md border-[3px] border-border bg-card p-1.5 text-foreground shadow-brutal-sm transition hover:bg-pop-marigold"
              aria-label={listening ? "Stop listening" : "Stop speaking"}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
