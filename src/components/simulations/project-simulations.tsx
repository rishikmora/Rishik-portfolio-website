"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ScanLine,
  Trophy,
  Github,
  Play,
  RotateCcw,
  CheckCircle2,
  Loader2,
  Cpu,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAudio, useHoverSound } from "@/components/audio/audio-provider";

type SimKey = "vaccsafe" | "ipl" | "deviq";

const TABS: { key: SimKey; label: string; icon: LucideIcon }[] = [
  { key: "vaccsafe", label: "VaccSafe Detection", icon: ScanLine },
  { key: "ipl", label: "IPL Predictor", icon: Trophy },
  { key: "deviq", label: "DevIQ Analyzer", icon: Github },
];

// ---------------------------------------------------------------------------
// VaccSafe — simulated YOLOv8 detection over a synthetic "sample" canvas.
// ---------------------------------------------------------------------------
function VaccSafeSim() {
  const { play } = useAudio();
  const [phase, setPhase] = React.useState<"idle" | "scanning" | "done">("idle");

  const boxes = [
    { x: 18, y: 24, w: 34, h: 40, label: "vial", conf: 0.94 },
    { x: 60, y: 46, w: 26, h: 30, label: "label", conf: 0.88 },
    { x: 30, y: 64, w: 22, h: 22, label: "cap", conf: 0.91 },
  ];

  const run = () => {
    if (phase === "scanning") return;
    play("transition");
    setPhase("scanning");
    window.setTimeout(() => {
      setPhase("done");
      play("success");
    }, 2100);
  };

  return (
    <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-gradient-to-br from-card to-muted">
        {/* synthetic specimen */}
        <div className="absolute inset-0 grid-mask opacity-20" aria-hidden="true" />
        <div className="absolute left-[22%] top-[26%] h-[38%] w-[28%] rounded-lg bg-gradient-to-b from-primary/30 to-primary/5 blur-[1px]" />
        <div className="absolute left-[62%] top-[48%] h-[26%] w-[20%] rounded-md bg-gradient-to-b from-portal-sand/40 to-portal-sand/5 blur-[1px]" />
        <div className="absolute left-[32%] top-[66%] h-[18%] w-[16%] rounded-full bg-gradient-to-b from-emerald-500/30 to-emerald-500/5 blur-[1px]" />

        {/* scan line */}
        <AnimatePresence>
          {phase === "scanning" ? (
            <motion.div
              className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent"
              initial={{ top: "-20%" }}
              animate={{ top: "110%" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, ease: "linear" }}
            >
              <div className="absolute bottom-0 h-px w-full bg-primary shadow-[0_0_12px_2px_rgba(201,100,66,0.5)]" />
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* detection boxes */}
        <AnimatePresence>
          {phase === "done"
            ? boxes.map((b, i) => (
                <motion.div
                  key={b.label}
                  className="absolute rounded border-2 border-primary"
                  style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` }}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.12 }}
                >
                  <span className="absolute -top-5 left-0 whitespace-nowrap rounded bg-primary px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground">
                    {b.label} {Math.round(b.conf * 100)}%
                  </span>
                </motion.div>
              ))
            : null}
        </AnimatePresence>

        {phase === "idle" ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="rounded-full border border-border bg-card/80 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
              Sample specimen loaded
            </span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-col justify-center">
        <Badge variant="glow">YOLOv8 · &lt;2s inference</Badge>
        <h4 className="mt-4 font-display text-xl font-semibold text-foreground">Object detection demo</h4>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          A simulation of the VaccSafe pipeline: run inference on a sample specimen and watch the model localize and classify regions with confidence scores.
        </p>

        <div className="mt-5 space-y-2">
          {phase === "done" ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1.5">
              {boxes.map((b) => (
                <div key={b.label} className="flex items-center justify-between rounded-md border border-border bg-card px-3 py-1.5 text-sm">
                  <span className="flex items-center gap-2 text-foreground/75">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    {b.label}
                  </span>
                  <span className="font-mono text-portal-terracotta-dark">{Math.round(b.conf * 100)}%</span>
                </div>
              ))}
            </motion.div>
          ) : null}
        </div>

        <button
          type="button"
          onClick={phase === "done" ? () => setPhase("idle") : run}
          disabled={phase === "scanning"}
          className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg border border-primary/30 bg-primary/12 px-4 py-2.5 text-sm font-semibold text-portal-terracotta-dark transition hover:bg-primary/20 disabled:opacity-50"
        >
          {phase === "scanning" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Detecting…
            </>
          ) : phase === "done" ? (
            <>
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Run again
            </>
          ) : (
            <>
              <Play className="h-4 w-4" aria-hidden="true" /> Run detection
            </>
          )}
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// IPL Predictor — pick two teams, get a deterministic "simulated" prediction.
// ---------------------------------------------------------------------------
const TEAMS = ["MI", "CSK", "RCB", "KKR", "SRH", "GT", "RR", "DC"];

function IplSim() {
  const { play } = useAudio();
  const hoverSound = useHoverSound();
  const [teamA, setTeamA] = React.useState("MI");
  const [teamB, setTeamB] = React.useState("CSK");
  const [result, setResult] = React.useState<{ a: number; b: number } | null>(null);
  const [computing, setComputing] = React.useState(false);

  const predict = () => {
    if (teamA === teamB || computing) return;
    play("transition");
    setComputing(true);
    setResult(null);
    window.setTimeout(() => {
      // Deterministic pseudo-prediction from team names — stable & repeatable.
      const seed = (teamA.charCodeAt(0) * 31 + teamB.charCodeAt(1) * 17) % 100;
      const a = 38 + (seed % 25);
      const b = 100 - a;
      setResult({ a, b });
      setComputing(false);
      play("success");
    }, 1400);
  };

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="flex flex-col justify-center">
        <Badge variant="glow">34 engineered features</Badge>
        <h4 className="mt-4 font-display text-xl font-semibold text-foreground">Match win predictor</h4>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Select two franchises and run a simulated win-probability model — echoing the gradient-boosting + quantile regression approach from Rishik&apos;s IPL projects.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {([["Team A", teamA, setTeamA], ["Team B", teamB, setTeamB]] as const).map(([label, val, setter]) => (
            <div key={label}>
              <p className="mb-1.5 text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
              <div className="grid grid-cols-4 gap-1.5">
                {TEAMS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    {...hoverSound}
                    onClick={() => {
                      setter(t);
                      setResult(null);
                      play("click");
                    }}
                    className={`rounded-md border px-1 py-1.5 text-xs font-bold transition ${
                      val === t
                        ? "border-primary/60 bg-primary/15 text-foreground"
                        : "border-border bg-card text-muted-foreground hover:border-primary/25"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={predict}
          disabled={teamA === teamB || computing}
          className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg border border-primary/30 bg-primary/12 px-4 py-2.5 text-sm font-semibold text-portal-terracotta-dark transition hover:bg-primary/20 disabled:opacity-50"
        >
          {computing ? (
            <>
              <Cpu className="h-4 w-4 animate-pulse" aria-hidden="true" /> Modeling…
            </>
          ) : (
            <>
              <Trophy className="h-4 w-4" aria-hidden="true" /> Predict winner
            </>
          )}
        </button>
        {teamA === teamB ? <p className="mt-2 text-xs text-amber-700">Pick two different teams.</p> : null}
      </div>

      <div className="flex items-center justify-center rounded-xl border border-border bg-gradient-to-br from-card to-muted p-6">
        <AnimatePresence mode="wait">
          {result ? (
            <motion.div
              key="result"
              className="w-full"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-4 flex items-center justify-between text-sm font-bold">
                <span className={result.a >= result.b ? "text-portal-terracotta-dark" : "text-muted-foreground"}>{teamA}</span>
                <span className={result.b > result.a ? "text-[#8A7B52]" : "text-muted-foreground"}>{teamB}</span>
              </div>
              <div className="flex h-4 overflow-hidden rounded-full bg-border">
                <motion.div
                  className="bg-gradient-to-r from-primary to-portal-terracotta-dark"
                  initial={{ width: 0 }}
                  animate={{ width: `${result.a}%` }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.div
                  className="bg-gradient-to-r from-portal-sand to-[#8A7B52]"
                  initial={{ width: 0 }}
                  animate={{ width: `${result.b}%` }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                <span>{result.a}% win prob</span>
                <span>{result.b}% win prob</span>
              </div>
              <p className="mt-5 text-center font-display text-lg font-bold text-foreground">
                {result.a >= result.b ? teamA : teamB} favored
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="placeholder"
              className="text-center text-sm text-muted-foreground/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {computing ? (
                <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary/70" aria-hidden="true" />
              ) : (
                <span>Prediction output appears here</span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// DevIQ — simulated multi-agent GitHub profile scan with streaming verdicts.
// ---------------------------------------------------------------------------
const AGENTS = [
  { name: "Architecture", verdict: "Modular, service-oriented", score: 92 },
  { name: "Code Quality", verdict: "Typed, well-structured", score: 88 },
  { name: "Security", verdict: "Auth + secrets handled", score: 85 },
  { name: "Career Readiness", verdict: "Senior-track signals", score: 90 },
];

function DevIqSim() {
  const { play } = useAudio();
  const [running, setRunning] = React.useState(false);
  const [revealed, setRevealed] = React.useState(0);

  const run = () => {
    if (running) return;
    play("transition");
    setRunning(true);
    setRevealed(0);
    AGENTS.forEach((_, i) => {
      window.setTimeout(() => {
        setRevealed(i + 1);
        play("hover");
        if (i === AGENTS.length - 1) {
          setRunning(false);
          play("success");
        }
      }, 600 * (i + 1));
    });
  };

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="flex flex-col justify-center">
        <Badge variant="glow">7-agent analysis</Badge>
        <h4 className="mt-4 font-display text-xl font-semibold text-foreground">Profile intelligence scan</h4>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          DevIQ runs a sample GitHub profile through specialized agents that grade architecture, code quality, security, and career readiness in real time.
        </p>
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground">
          <Github className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="font-mono">github.com/rishikmora</span>
        </div>
        <button
          type="button"
          onClick={run}
          disabled={running}
          className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg border border-primary/30 bg-primary/12 px-4 py-2.5 text-sm font-semibold text-portal-terracotta-dark transition hover:bg-primary/20 disabled:opacity-50"
        >
          {running ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Agents running…
            </>
          ) : (
            <>
              <Play className="h-4 w-4" aria-hidden="true" /> Analyze profile
            </>
          )}
        </button>
      </div>

      <div className="space-y-2.5 rounded-xl border border-border bg-gradient-to-br from-card to-muted p-5">
        {AGENTS.map((agent, i) => (
          <motion.div
            key={agent.name}
            className="rounded-lg border border-border bg-card p-3"
            initial={{ opacity: 0.25 }}
            animate={{ opacity: i < revealed ? 1 : 0.25 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-semibold text-foreground/80">
                {i < revealed ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <span className="h-4 w-4 rounded-full border border-border" />
                )}
                {agent.name}
              </span>
              {i < revealed ? (
                <span className="font-mono text-sm text-portal-terracotta-dark">{agent.score}</span>
              ) : null}
            </div>
            <AnimatePresence>
              {i < revealed ? (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-1.5 pl-6 text-xs text-muted-foreground"
                >
                  {agent.verdict}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </motion.div>
        ))}
        {revealed === AGENTS.length ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-1 rounded-lg border border-primary/25 bg-primary/10 px-3 py-2 text-center text-sm font-bold text-portal-terracotta-dark"
          >
            Overall: 89/100 · Strong hire signal
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}

export function ProjectSimulations() {
  const [active, setActive] = React.useState<SimKey>("vaccsafe");
  const hoverSound = useHoverSound();
  const { play } = useAudio();

  return (
    <div className="rounded-2xl border border-border bg-card p-5 backdrop-blur-xl sm:p-7">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Badge variant="glow">Interactive Demos</Badge>
          <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">
            Don&apos;t just read the projects — run them.
          </h3>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              {...hoverSound}
              onClick={() => {
                setActive(tab.key);
                play("click");
              }}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                isActive
                  ? "border-primary/50 bg-primary/12 text-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/25 hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
        >
          {active === "vaccsafe" ? <VaccSafeSim /> : active === "ipl" ? <IplSim /> : <DevIqSim />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
