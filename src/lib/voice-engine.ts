"use client";

/**
 * Thin wrapper over the browser Web Speech APIs (synthesis + recognition).
 *
 * Two hard browser constraints shape the design:
 *
 *  1. `speechSynthesis.speak()` is blocked until the page has seen a real user
 *     gesture. A portfolio therefore *cannot* literally talk on load — the
 *     greeting is armed on mount and fired from the first pointer/key event.
 *  2. `SpeechRecognition` is Chromium-only and webkit-prefixed. Everything here
 *     degrades to plain text input when it is missing.
 */

type SpeechAlternative = { transcript: string };
type SpeechResult = { 0: SpeechAlternative; isFinal: boolean; length: number };
type SpeechResultList = { length: number; [index: number]: SpeechResult };
type SpeechResultEvent = { resultIndex: number; results: SpeechResultList };
type SpeechErrorEvent = { error: string };

interface RecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechResultEvent) => void) | null;
  onerror: ((event: SpeechErrorEvent) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
}

type RecognitionCtor = new () => RecognitionLike;

type SpeechWindow = Window & {
  SpeechRecognition?: RecognitionCtor;
  webkitSpeechRecognition?: RecognitionCtor;
};

/**
 * Preference order for the assistant voice. The en-GB entries land closest to
 * the calm, measured "computer" read the design is going for; the rest are
 * fallbacks so every platform gets *something* reasonable.
 */
const VOICE_PREFERENCES = [
  "Google UK English Male",
  "Daniel",
  "Microsoft Ryan Online (Natural) - English (United Kingdom)",
  "Google UK English Female",
  "Microsoft Sonia Online (Natural) - English (United Kingdom)",
  "Samantha",
  "Google US English",
];

export type VoiceStatus = "idle" | "speaking" | "listening";

class VoiceEngine {
  private synth: SpeechSynthesis | null = null;
  private voice: SpeechSynthesisVoice | null = null;
  private recognition: RecognitionLike | null = null;
  private recognitionCtor: RecognitionCtor | null = null;

  constructor() {
    if (typeof window === "undefined") return;

    this.synth = window.speechSynthesis ?? null;
    if (this.synth) {
      this.pickVoice();
      // Voice lists populate asynchronously in Chrome.
      this.synth.addEventListener?.("voiceschanged", () => this.pickVoice());
    }

    const w = window as SpeechWindow;
    this.recognitionCtor = w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
  }

  private pickVoice() {
    if (!this.synth) return;
    const voices = this.synth.getVoices();
    if (!voices.length) return;

    for (const name of VOICE_PREFERENCES) {
      const match = voices.find((v) => v.name === name);
      if (match) {
        this.voice = match;
        return;
      }
    }
    this.voice = voices.find((v) => v.lang?.startsWith("en")) ?? voices[0] ?? null;
  }

  get ttsSupported() {
    return !!this.synth;
  }

  get sttSupported() {
    return !!this.recognitionCtor;
  }

  // ---- Synthesis ---------------------------------------------------------

  /** Speaks `text`, cancelling anything already queued. */
  speak(text: string, { onStart, onEnd }: { onStart?: () => void; onEnd?: () => void } = {}) {
    if (!this.synth || !text.trim()) {
      onEnd?.();
      return;
    }

    this.synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    if (this.voice) utterance.voice = this.voice;
    // Slightly under-driven rate and pitch read as deliberate rather than perky.
    utterance.rate = 0.98;
    utterance.pitch = 0.9;
    utterance.volume = 1;
    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    this.synth.speak(utterance);
  }

  stopSpeaking() {
    this.synth?.cancel();
  }

  // ---- Dictation ---------------------------------------------------------

  private clearRecognition() {
    if (!this.recognition) return;
    const recognition = this.recognition;
    // Detach first so teardown does not re-enter our own handlers.
    recognition.onresult = null;
    recognition.onerror = null;
    recognition.onend = null;
    recognition.onstart = null;
    try {
      recognition.abort();
    } catch {
      /* already stopped */
    }
    this.recognition = null;
  }

  /**
   * Starts one dictation pass. `onResult` fires for interim and final chunks so
   * the composer can show live text; `onDone` always fires exactly once.
   */
  listen({
    onResult,
    onDone,
    onError,
  }: {
    onResult: (transcript: string, isFinal: boolean) => void;
    onDone: () => void;
    onError?: (error: string) => void;
  }) {
    if (!this.recognitionCtor) {
      onDone();
      return;
    }

    this.clearRecognition();

    const recognition = new this.recognitionCtor();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    // `onend` and `onerror` can both fire for one session; guard so the caller
    // never sees a duplicate completion.
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      this.recognition = null;
      onDone();
    };

    recognition.onresult = (event) => {
      let transcript = "";
      let isFinal = false;
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        transcript += result[0].transcript;
        if (result.isFinal) isFinal = true;
      }
      onResult(transcript.trim(), isFinal);
    };

    recognition.onerror = (event) => {
      onError?.(event.error);
      finish();
    };

    recognition.onend = finish;

    this.recognition = recognition;
    try {
      recognition.start();
    } catch {
      // start() throws if called while already running — treat as a no-op.
      finish();
    }
  }

  stopListening() {
    this.clearRecognition();
  }
}

/** Single browser-side instance; `null` during SSR. */
export const voiceEngine = typeof window === "undefined" ? null : new VoiceEngine();
