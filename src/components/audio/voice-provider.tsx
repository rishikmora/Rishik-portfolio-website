"use client";

import * as React from "react";
import { voiceEngine, type VoiceStatus } from "@/lib/voice-engine";

/** Spoken once per session, the first time the visitor interacts with the page. */
export const VOICE_GREETING = "Welcome. I'm Rishik's AI assistant. Ask anything.";

const STORAGE_KEY = "rimo-voice-enabled";
const SESSION_GREETED = "rimo-voice-greeted";

type VoiceContextValue = {
  ttsSupported: boolean;
  sttSupported: boolean;
  voiceEnabled: boolean;
  toggleVoice: () => void;
  status: VoiceStatus;
  caption: string;
  interim: string;
  speak: (text: string, onDone?: () => void) => void;
  stopSpeaking: () => void;
  startListening: (onFinal: (transcript: string) => void) => void;
  stopListening: () => void;
};

const Ctx = React.createContext<VoiceContextValue | null>(null);

export function VoiceProvider({ children }: { children: React.ReactNode }) {
  const [voiceEnabled, setVoiceEnabled] = React.useState(true);
  const [status, setStatus] = React.useState<VoiceStatus>("idle");
  const [caption, setCaption] = React.useState("");
  const [interim, setInterim] = React.useState("");

  /**
   * Capability flags must start `false` and resolve after mount.
   *
   * `voiceEngine` is null during SSR, so reading it directly would render the
   * voice controls on the client but not on the server — a hydration mismatch.
   * Starting false makes the first client render agree with the server HTML;
   * the controls appear on the commit right after hydration.
   */
  const [support, setSupport] = React.useState({ tts: false, stt: false });
  const ttsSupported = support.tts;
  const sttSupported = support.stt;

  // Restore the visitor's choice. Speech output defaults on, but is sticky
  // once changed.
  React.useEffect(() => {
    setSupport({ tts: !!voiceEngine?.ttsSupported, stt: !!voiceEngine?.sttSupported });
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored !== null) setVoiceEnabled(stored === "true");
  }, []);

  const speak = React.useCallback((text: string, onDone?: () => void) => {
    if (!voiceEngine || !text.trim()) {
      onDone?.();
      return;
    }
    setCaption(text);
    voiceEngine.speak(text, {
      onStart: () => setStatus("speaking"),
      onEnd: () => {
        setStatus("idle");
        // Leave the caption up briefly so it can actually be read.
        window.setTimeout(() => setCaption(""), 2200);
        onDone?.();
      },
    });
  }, []);

  const stopSpeaking = React.useCallback(() => {
    voiceEngine?.stopSpeaking();
    setStatus("idle");
    setCaption("");
  }, []);

  const toggleVoice = React.useCallback(() => {
    setVoiceEnabled((prev) => {
      const next = !prev;
      window.localStorage.setItem(STORAGE_KEY, String(next));
      if (!next) {
        voiceEngine?.stopSpeaking();
        setStatus("idle");
        setCaption("");
      }
      return next;
    });
  }, []);

  /**
   * Autoplay policy blocks synthesis until the page has seen a real gesture, so
   * the greeting waits for the first pointer or key event instead of firing on
   * load. Once per session only — a greeting on every route change is grating.
   */
  React.useEffect(() => {
    if (!voiceEnabled || !ttsSupported) return;
    if (window.sessionStorage.getItem(SESSION_GREETED) === "true") return;

    const greet = () => {
      // A background or prerendered tab must not start talking. Stay armed
      // instead of consuming the greeting, so it lands when the tab is looked at.
      if (document.hidden) return;
      window.sessionStorage.setItem(SESSION_GREETED, "true");
      speak(VOICE_GREETING);
      teardown();
    };

    const teardown = () => {
      document.removeEventListener("pointerdown", greet);
      document.removeEventListener("keydown", greet);
      document.removeEventListener("touchstart", greet);
    };

    // Not `{ once: true }` — a gesture arriving while hidden is intentionally
    // ignored, and the listener has to survive to catch the next one.
    document.addEventListener("pointerdown", greet);
    document.addEventListener("keydown", greet);
    document.addEventListener("touchstart", greet);
    return teardown;
  }, [voiceEnabled, ttsSupported, speak]);

  // Never keep talking into a backgrounded tab.
  React.useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") stopSpeaking();
    };
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, [stopSpeaking]);

  const startListening = React.useCallback(
    (onFinal: (transcript: string) => void) => {
      if (!voiceEngine?.sttSupported) return;
      voiceEngine.stopSpeaking();
      setInterim("");
      setStatus("listening");

      let finalText = "";
      voiceEngine.listen({
        onResult: (transcript, isFinal) => {
          setInterim(transcript);
          if (isFinal) finalText = transcript;
        },
        onDone: () => {
          setStatus("idle");
          setInterim("");
          const text = finalText.trim();
          if (text) onFinal(text);
        },
        onError: () => {
          setStatus("idle");
          setInterim("");
        },
      });
    },
    [],
  );

  const stopListening = React.useCallback(() => {
    voiceEngine?.stopListening();
    setStatus("idle");
    setInterim("");
  }, []);

  const value = React.useMemo<VoiceContextValue>(
    () => ({
      ttsSupported,
      sttSupported,
      voiceEnabled,
      toggleVoice,
      status,
      caption,
      interim,
      speak,
      stopSpeaking,
      startListening,
      stopListening,
    }),
    [
      ttsSupported,
      sttSupported,
      voiceEnabled,
      toggleVoice,
      status,
      caption,
      interim,
      speak,
      stopSpeaking,
      startListening,
      stopListening,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useVoice(): VoiceContextValue {
  const ctx = React.useContext(Ctx);
  if (!ctx) {
    // No-op fallback so components never crash outside the provider.
    return {
      ttsSupported: false,
      sttSupported: false,
      voiceEnabled: false,
      toggleVoice: () => {},
      status: "idle",
      caption: "",
      interim: "",
      speak: () => {},
      stopSpeaking: () => {},
      startListening: () => {},
      stopListening: () => {},
    };
  }
  return ctx;
}
