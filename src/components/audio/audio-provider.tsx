"use client";

import * as React from "react";
import { audioEngine } from "@/lib/audio-engine";

type SoundName = "hover" | "click" | "transition" | "open" | "close" | "success";

type AudioContextValue = {
  enabled: boolean;
  volume: number;
  toggle: () => void;
  setVolume: (v: number) => void;
  play: (name: SoundName) => void;
};

const Ctx = React.createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = React.useState(false);
  const [volume, setVolumeState] = React.useState(0.5);

  const toggle = React.useCallback(() => {
    if (!audioEngine) return;
    if (enabled) {
      audioEngine.disable();
      setEnabled(false);
    } else {
      void audioEngine.enable().then((ok) => {
        if (ok) {
          setEnabled(true);
          audioEngine.startAmbient();
        }
      });
    }
  }, [enabled]);

  const setVolume = React.useCallback((v: number) => {
    if (!audioEngine) return;
    audioEngine.setVolume(v);
    setVolumeState(v);
  }, []);

  const play = React.useCallback((name: SoundName) => {
    audioEngine?.play(name);
  }, []);

  const value = React.useMemo(
    () => ({ enabled, volume, toggle, setVolume, play }),
    [enabled, volume, toggle, setVolume, play],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAudio(): AudioContextValue {
  const ctx = React.useContext(Ctx);
  if (!ctx) {
    // Safe no-op fallback so components never crash outside the provider.
    return {
      enabled: false,
      volume: 0,
      toggle: () => {},
      setVolume: () => {},
      play: () => {},
    };
  }
  return ctx;
}

/** Attaches a hover sound to any element via props spread. */
export function useHoverSound() {
  const { play } = useAudio();
  return React.useMemo(
    () => ({
      onPointerEnter: (e: React.PointerEvent) => {
        if (e.pointerType !== "touch") play("hover");
      },
    }),
    [play],
  );
}
