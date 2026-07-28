"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquareOff, Speech, Volume2, VolumeX } from "lucide-react";
import { useAudio } from "@/components/audio/audio-provider";
import { useVoice, VOICE_GREETING } from "@/components/audio/voice-provider";

export function AudioControl() {
  const { enabled, volume, toggle, setVolume } = useAudio();
  const { ttsSupported, voiceEnabled, toggleVoice, speak, status } = useVoice();
  const [showSlider, setShowSlider] = React.useState(false);

  return (
    <div
      className="fixed bottom-5 left-4 z-40 flex items-center gap-2 sm:left-5"
      style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
    >
      {/* Ambient audio + its volume slider share one hover group. */}
      <div
        className="flex items-center gap-2"
        onMouseEnter={() => setShowSlider(true)}
        onMouseLeave={() => setShowSlider(false)}
      >
        <motion.button
          type="button"
          onClick={toggle}
          whileTap={{ scale: 0.92 }}
          className={`flex h-12 w-12 items-center justify-center rounded-lg border-[3px] border-border shadow-brutal transition hover:-translate-y-0.5 ${
            enabled ? "bg-pop-lime text-pop-ink" : "bg-card text-foreground hover:bg-pop-marigold"
          }`}
          aria-label={enabled ? "Mute ambient audio" : "Enable ambient audio"}
          aria-pressed={enabled}
        >
          {enabled ? (
            <span className="relative">
              <Volume2 className="h-5 w-5" aria-hidden="true" />
              <span className="absolute -right-1.5 -top-1.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pop-coral" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-border bg-pop-coral" />
              </span>
            </span>
          ) : (
            <VolumeX className="h-5 w-5" aria-hidden="true" />
          )}
        </motion.button>

        <AnimatePresence>
          {enabled && showSlider ? (
            <motion.div
              className="flex items-center rounded-lg border-[3px] border-border bg-card px-3 py-2.5 shadow-brutal"
              initial={{ opacity: 0, x: -8, width: 0 }}
              animate={{ opacity: 1, x: 0, width: "auto" }}
              exit={{ opacity: 0, x: -8, width: 0 }}
              transition={{ duration: 0.22 }}
            >
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                aria-label="Ambient volume"
                className="h-2 w-24 cursor-pointer appearance-none rounded-full border-2 border-border bg-pop-cream [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-border [&::-webkit-slider-thumb]:bg-pop-coral"
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Assistant voice. Hidden entirely when the browser can't synthesize. */}
      {ttsSupported ? (
        <motion.button
          type="button"
          onClick={() => {
            // Turning it back on replays the greeting so the toggle has an
            // audible result instead of silently arming a future event.
            if (!voiceEnabled) speak(VOICE_GREETING);
            toggleVoice();
          }}
          whileTap={{ scale: 0.92 }}
          className={`flex h-12 w-12 items-center justify-center rounded-lg border-[3px] border-border shadow-brutal transition hover:-translate-y-0.5 ${
            voiceEnabled ? "bg-pop-cyan text-pop-ink" : "bg-card text-foreground hover:bg-pop-marigold"
          }`}
          aria-label={voiceEnabled ? "Mute assistant voice" : "Enable assistant voice"}
          aria-pressed={voiceEnabled}
        >
          {voiceEnabled ? (
            <span className="relative">
              <Speech className="h-5 w-5" aria-hidden="true" />
              {status === "speaking" ? (
                <span className="absolute -right-1.5 -top-1.5 flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pop-coral" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-border bg-pop-coral" />
                </span>
              ) : null}
            </span>
          ) : (
            <MessageSquareOff className="h-5 w-5" aria-hidden="true" />
          )}
        </motion.button>
      ) : null}
    </div>
  );
}
