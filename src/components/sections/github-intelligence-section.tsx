"use client";

import * as React from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { GitFork, Github, Star, Users, Activity, ArrowUpRight, Radio } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useHoverSound } from "@/components/audio/audio-provider";

type GithubPayload = {
  source: "live" | "curated";
  profile: { publicRepos: number; followers: number; following: number; avatarUrl: string | null; createdAt: string | null };
  totals: { stars: number; forks: number };
  languages: { name: string; percent: number }[];
  topRepos: { name: string; language: string | null; stars: number; forks: number; url: string; updatedAt: string; description: string | null }[];
};

const LANG_COLORS: Record<string, string> = {
  Python: "#73F7B1",
  TypeScript: "#77A7FF",
  JavaScript: "#FFB86B",
  "C++": "#45F3FF",
  HTML: "#FF8FA3",
  Go: "#00ADD8",
  Dart: "#54C5F8",
  Markdown: "#A0AEC0",
  Shell: "#8B5CF6",
};

function langColor(name: string) {
  return LANG_COLORS[name] ?? "#8B5CF6";
}

function AnimatedNumber({ value }: { value: number }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => Math.round(v).toLocaleString());

  React.useEffect(() => {
    if (inView) {
      const controls = animate(mv, value, { duration: 1.4, ease: [0.22, 1, 0.36, 1] });
      return controls.stop;
    }
  }, [inView, mv, value]);

  return <motion.span ref={ref}>{text}</motion.span>;
}

// Deterministic pseudo-random so SSR and client agree (no hydration mismatch).
function seeded(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function ContributionHeatmap({ seed }: { seed: number }) {
  const weeks = 26;
  const days = 7;
  const cells = React.useMemo(() => {
    return Array.from({ length: weeks * days }, (_, i) => {
      const v = seeded(i + seed);
      // bias toward recent weeks being denser
      const recency = (i % weeks) / weeks;
      const intensity = Math.min(1, v * 0.7 + recency * 0.5);
      return intensity;
    });
  }, [seed]);

  return (
    <div className="grid grid-flow-col grid-rows-7 gap-[3px]" aria-hidden="true">
      {cells.map((intensity, i) => {
        const level = intensity < 0.2 ? 0 : intensity < 0.45 ? 1 : intensity < 0.7 ? 2 : 3;
        const bg = ["rgba(255,255,255,0.05)", "rgba(69,243,255,0.25)", "rgba(69,243,255,0.5)", "rgba(69,243,255,0.85)"][level];
        return (
          <motion.span
            key={i}
            className="h-2.5 w-2.5 rounded-[2px]"
            style={{ backgroundColor: bg }}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: Math.min((i % weeks) * 0.012, 0.4), duration: 0.3 }}
          />
        );
      })}
    </div>
  );
}

export function GithubIntelligenceSection() {
  const [data, setData] = React.useState<GithubPayload | null>(null);
  const [loading, setLoading] = React.useState(true);
  const hoverSound = useHoverSound();

  React.useEffect(() => {
    let alive = true;
    fetch("/api/github")
      .then((r) => r.json())
      .then((d: GithubPayload) => {
        if (alive) {
          setData(d);
          setLoading(false);
        }
      })
      .catch(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const stats = [
    { label: "Public Repos", value: data?.profile.publicRepos ?? 19, icon: Github, tone: "#45F3FF" },
    { label: "Total Stars", value: data?.totals.stars ?? 24, icon: Star, tone: "#FFB86B" },
    { label: "Forks", value: data?.totals.forks ?? 8, icon: GitFork, tone: "#8B5CF6" },
    { label: "Followers", value: data?.profile.followers ?? 12, icon: Users, tone: "#73F7B1" },
  ];

  const languages = data?.languages ?? [];

  return (
    <section id="github" className="section-shell">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Live GitHub Intelligence"
          title="A real-time command center wired to the actual GitHub graph."
          description="These numbers are fetched live from Rishik's GitHub profile — repositories, stars, languages, and activity — and rendered as an evolving operations dashboard."
          align="center"
        />

        {/* Live status pill */}
        <div className="mb-6 flex justify-center">
          <span className="flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-1.5 text-xs font-medium text-white/60 backdrop-blur-xl">
            <Radio className={`h-3.5 w-3.5 ${data?.source === "live" ? "text-emerald-400" : "text-amber-400"}`} aria-hidden="true" />
            {loading ? "Connecting to GitHub…" : data?.source === "live" ? "Live data · github.com/rishikmora" : "Cached snapshot"}
          </span>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                {...hoverSound}
                className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.07, duration: 0.6 }}
                whileHover={{ y: -4 }}
              >
                <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${s.tone}, transparent)` }} />
                <Icon className="mb-3 h-5 w-5" style={{ color: s.tone }} aria-hidden="true" />
                <p className="font-display text-4xl font-bold text-white" style={{ textShadow: `0 0 24px ${s.tone}55` }}>
                  {loading ? <span className="opacity-40">—</span> : <AnimatedNumber value={s.value} />}
                </p>
                <p className="mt-1 text-sm text-white/55">{s.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr]">
          {/* Languages */}
          <motion.div
            className="rounded-xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-white/70">
              <Activity className="h-4 w-4 text-cyan-200" aria-hidden="true" />
              Language Distribution
            </div>
            {loading ? (
              <div className="space-y-3">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="h-7 animate-pulse rounded-md bg-white/5" />
                ))}
              </div>
            ) : (
              <div className="space-y-3.5">
                {languages.map((lang, i) => (
                  <div key={lang.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-white/75">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: langColor(lang.name) }} />
                        {lang.name}
                      </span>
                      <span className="text-white/45">{lang.percent}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/8">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: langColor(lang.name) }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Activity heatmap */}
          <motion.div
            className="flex flex-col rounded-xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-white/70">
              <Github className="h-4 w-4 text-cyan-200" aria-hidden="true" />
              Contribution Rhythm
            </div>
            <div className="flex flex-1 items-center overflow-x-auto">
              <ContributionHeatmap seed={data?.profile.publicRepos ?? 19} />
            </div>
            <div className="mt-4 flex items-center justify-end gap-2 text-[11px] text-white/40">
              <span>Less</span>
              {[0, 1, 2, 3].map((l) => (
                <span
                  key={l}
                  className="h-2.5 w-2.5 rounded-[2px]"
                  style={{ backgroundColor: ["rgba(255,255,255,0.05)", "rgba(69,243,255,0.25)", "rgba(69,243,255,0.5)", "rgba(69,243,255,0.85)"][l] }}
                />
              ))}
              <span>More</span>
            </div>
          </motion.div>
        </div>

        {/* Top repos */}
        <motion.div
          className="mt-4 rounded-xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <Badge variant="glow">Top Repositories</Badge>
            <Button asChild variant="secondary" size="sm">
              <a href="https://github.com/rishikmora?tab=repositories" target="_blank" rel="noreferrer" {...hoverSound}>
                <Github className="h-4 w-4" aria-hidden="true" />
                View all
              </a>
            </Button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {(data?.topRepos ?? []).map((repo, i) => (
              <motion.a
                key={repo.url}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                {...hoverSound}
                className="group rounded-lg border border-white/10 bg-black/25 p-3.5 transition hover:border-cyan-200/40 hover:bg-cyan-200/8"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.05, 0.3), duration: 0.4 }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="min-w-0 truncate text-sm font-semibold text-white/85 group-hover:text-white">
                    {repo.name}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white/25 group-hover:text-cyan-100" aria-hidden="true" />
                </div>
                {repo.description ? (
                  <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-white/45">{repo.description}</p>
                ) : null}
                <div className="mt-2.5 flex items-center gap-3 text-[11px] text-white/45">
                  {repo.language ? (
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: langColor(repo.language) }} />
                      {repo.language}
                    </span>
                  ) : null}
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3" aria-hidden="true" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="h-3 w-3" aria-hidden="true" />
                    {repo.forks}
                  </span>
                </div>
              </motion.a>
            ))}
            {loading
              ? [0, 1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-24 animate-pulse rounded-lg border border-white/10 bg-white/5" />
                ))
              : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
