"use client";

// Lightweight Web Audio engine. Synthesizes subtle UI sounds at runtime so the
// portfolio ships zero audio assets. All sounds are gated behind an explicit
// user opt-in (browser autoplay policy) and a global mute/volume.

type SoundName = "hover" | "click" | "transition" | "open" | "close" | "success";

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private ambientNodes: { osc: OscillatorNode; gain: GainNode }[] = [];
  private ambientOn = false;
  private _volume = 0.5;
  private _enabled = false;
  private lastHover = 0;

  get enabled() {
    return this._enabled;
  }

  get volume() {
    return this._volume;
  }

  private ensureContext() {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = this._volume;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return this.ctx;
  }

  async enable() {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === "suspended") await ctx.resume();
    this._enabled = true;
    this.play("success");
    return true;
  }

  disable() {
    this._enabled = false;
    this.stopAmbient();
  }

  setVolume(v: number) {
    this._volume = Math.max(0, Math.min(1, v));
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this._volume, this.ctx.currentTime, 0.05);
    }
  }

  private blip(opts: {
    freq: number;
    type: OscillatorType;
    duration: number;
    gain: number;
    sweepTo?: number;
  }) {
    if (!this._enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.master) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    osc.type = opts.type;
    osc.frequency.setValueAtTime(opts.freq, now);
    if (opts.sweepTo) {
      osc.frequency.exponentialRampToValueAtTime(opts.sweepTo, now + opts.duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(opts.gain, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + opts.duration);

    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + opts.duration + 0.02);
  }

  play(name: SoundName) {
    if (!this._enabled) return;
    switch (name) {
      case "hover": {
        const t = performance.now();
        if (t - this.lastHover < 60) return; // throttle rapid hovers
        this.lastHover = t;
        this.blip({ freq: 880, type: "sine", duration: 0.06, gain: 0.04 });
        break;
      }
      case "click":
        this.blip({ freq: 520, type: "triangle", duration: 0.09, gain: 0.07, sweepTo: 760 });
        break;
      case "open":
        this.blip({ freq: 440, type: "sine", duration: 0.16, gain: 0.06, sweepTo: 880 });
        break;
      case "close":
        this.blip({ freq: 660, type: "sine", duration: 0.14, gain: 0.05, sweepTo: 330 });
        break;
      case "transition":
        this.blip({ freq: 320, type: "sine", duration: 0.5, gain: 0.05, sweepTo: 640 });
        break;
      case "success":
        this.blip({ freq: 523, type: "sine", duration: 0.12, gain: 0.06 });
        window.setTimeout(() => this.blip({ freq: 784, type: "sine", duration: 0.18, gain: 0.06 }), 90);
        break;
    }
  }

  startAmbient() {
    if (!this._enabled || this.ambientOn) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.master) return;
    this.ambientOn = true;

    // Two soft detuned drones, very low gain — an atmospheric "command center" hum.
    const freqs = [55, 82.5];
    for (const f of freqs) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.value = f;
      gain.gain.value = 0.022;

      lfo.frequency.value = 0.08;
      lfoGain.gain.value = 0.012;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);

      osc.connect(gain);
      gain.connect(this.master);
      osc.start();
      lfo.start();
      this.ambientNodes.push({ osc, gain });
      this.ambientNodes.push({ osc: lfo, gain: lfoGain });
    }
  }

  stopAmbient() {
    this.ambientOn = false;
    for (const { osc, gain } of this.ambientNodes) {
      try {
        if (this.ctx) gain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.2);
        osc.stop((this.ctx?.currentTime ?? 0) + 0.4);
      } catch {
        /* already stopped */
      }
    }
    this.ambientNodes = [];
  }
}

// Singleton shared across the app.
export const audioEngine = typeof window !== "undefined" ? new AudioEngine() : (null as unknown as AudioEngine);
