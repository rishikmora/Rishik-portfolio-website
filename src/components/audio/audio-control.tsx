"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useAudio } from "@/components/audio/audio-provider";

export function AudioControl() {
  const { enabled, volume, toggle, setVolume } = useAudio();
  const [showSlider, setShowSlider] = React.useState(false);

  return (
    <div
      className="fixed bottom-5 left-4 z-40 flex items-center gap-2 sm:left-5"
      style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
      onMouseEnter={() => setShowSlider(true)}
      onMouseLeave={() => setShowSlider(false)}
    >
      <AnimatePresence>
        {enabled && showSlider ? (
          <motion.div
            className="flex items-center rounded-lg border border-border bg-card/95 px-3 py-2.5 shadow-glow backdrop-blur-2xl"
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
              className="h-1 w-24 cursor-pointer appearance-none rounded-full bg-border accent-primary [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={toggle}
        whileTap={{ scale: 0.92 }}
        className={`flex h-12 w-12 items-center justify-center rounded-lg border backdrop-blur-2xl transition ${
          enabled
            ? "border-primary/40 bg-primary/12 text-portal-terracotta-dark shadow-glow"
            : "border-border bg-card/80 text-muted-foreground hover:border-primary/25 hover:text-foreground"
        }`}
        aria-label={enabled ? "Mute ambient audio" : "Enable ambient audio"}
        aria-pressed={enabled}
      >
        {enabled ? (
          <span className="relative">
            <Volume2 className="h-5 w-5" aria-hidden="true" />
            <span className="absolute -right-1 -top-1 flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
          </span>
        ) : (
          <VolumeX className="h-5 w-5" aria-hidden="true" />
        )}
      </motion.button>
    </div>
  );
}
