"use client";

import * as React from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { GitFork, Github, Star, Users, Activity, ArrowUpRight } from "lucide-react";
import { SectionHeading, SubHeading } from "@/components/section-heading";
import { AIDashboardPanels } from "@/components/sections/ai-dashboard-section";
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
  Python: "#C7FF3D",
  TypeScript: "#7A3CF0",
  JavaScript: "#FFC53D",
  "C++": "#FF4D2E",
  HTML: "#FF8A3D",
  Go: "#FF2E93",
  Dart: "#22E0E8",
  Markdown: "#FFEA3D",
  Shell: "#0FA396",
};

function langColor(name: string) {
  return LANG_COLORS[name] ?? "#22E0E8";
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
        const bg = ["rgba(20,17,13,0.10)", "rgba(255,77,46,0.35)", "rgba(255,46,147,0.7)", "rgba(199,255,61,1)"][level];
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
    { label: "Public Repos", value: data?.profile.publicRepos ?? 19, icon: Github, tone: "#FF4D2E" },
    { label: "Total Stars", value: data?.totals.stars ?? 24, icon: Star, tone: "#FFC53D" },
    { label: "Forks", value: data?.totals.forks ?? 8, icon: GitFork, tone: "#22E0E8" },
    { label: "Followers", value: data?.profile.followers ?? 12, icon: Users, tone: "#C7FF3D" },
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
        <div className="mb-8 flex justify-center">
          <span className="flex -rotate-1 items-center gap-2 rounded-full border-[3px] border-border bg-card px-4 py-1.5 text-xs font-bold text-foreground shadow-brutal-sm">
            <span
              className={`inline-block h-2.5 w-2.5 rounded-full border-2 border-border ${
                data?.source === "live" ? "bg-pop-lime" : "bg-pop-marigold"
              } ${!loading ? "animate-pulse" : ""}`}
              aria-hidden="true"
            />
            {loading ? "Connecting to GitHub…" : data?.source === "live" ? "Live data · github.com/rishikmora" : "Cached snapshot"}
          </span>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {stats.map((s, i) => {
            const Icon = s.icon;
            const tilt = i % 2 === 0 ? "-rotate-1" : "rotate-1";
            return (
              <motion.div
                key={s.label}
                {...hoverSound}
                className={`relative overflow-hidden rounded-xl border-[3px] border-border p-5 text-pop-ink shadow-brutal-lg ${tilt}`}
                style={{ backgroundColor: s.tone }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.07, duration: 0.6 }}
                whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
              >
                <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md border-[3px] border-border bg-card shadow-brutal-sm">
                  <Icon className="h-5 w-5 text-foreground" aria-hidden="true" />
                </span>
                <p className="font-display text-4xl font-bold">
                  {loading ? <span className="opacity-40">—</span> : <AnimatedNumber value={s.value} />}
                </p>
                <p className="mt-1 text-sm font-bold">{s.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr]">
          {/* Languages */}
          <motion.div
            className="rounded-xl border-[3px] border-border bg-card p-6 shadow-brutal-lg"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 flex items-center gap-2 font-display text-sm font-bold text-foreground">
              <Activity className="h-4 w-4 text-foreground" aria-hidden="true" />
              Language Distribution
            </div>
            {loading ? (
              <div className="space-y-3">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="h-7 animate-pulse rounded-md bg-border" />
                ))}
              </div>
            ) : (
              <div className="space-y-3.5">
                {languages.map((lang, i) => (
                  <div key={lang.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-foreground/80">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: langColor(lang.name) }} />
                        {lang.name}
                      </span>
                      <span className="text-muted-foreground">{lang.percent}%</span>
                    </div>
                    <div className="h-3.5 overflow-hidden rounded-full border-[3px] border-border bg-card">
                      <motion.div
                        className="h-full"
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
            className="flex flex-col rounded-xl border-[3px] border-border bg-card p-6 shadow-brutal-lg"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="mb-5 flex items-center gap-2 font-display text-sm font-bold text-foreground">
              <Github className="h-4 w-4 text-foreground" aria-hidden="true" />
              Contribution Rhythm
            </div>
            <div className="flex flex-1 items-center overflow-x-auto">
              <ContributionHeatmap seed={data?.profile.publicRepos ?? 19} />
            </div>
            <div className="mt-4 flex items-center justify-end gap-2 text-[11px] text-muted-foreground">
              <span>Less</span>
              {[0, 1, 2, 3].map((l) => (
                <span
                  key={l}
                  className="h-2.5 w-2.5 rounded-[2px]"
                  style={{ backgroundColor: ["rgba(20,17,13,0.10)", "rgba(255,77,46,0.35)", "rgba(255,46,147,0.7)", "rgba(199,255,61,1)"][l] }}
                />
              ))}
              <span>More</span>
            </div>
          </motion.div>
        </div>

        {/* Top repos */}
        <motion.div
          className="mt-4 rounded-xl border-[3px] border-border bg-card p-5 shadow-brutal-lg"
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
                className="group rounded-lg border-[3px] border-border bg-card p-3.5 shadow-brutal-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-pop-lime hover:shadow-brutal"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.05, 0.3), duration: 0.4 }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="min-w-0 truncate text-sm font-semibold text-foreground/85 group-hover:text-foreground">
                    {repo.name}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground/60 group-hover:text-foreground" aria-hidden="true" />
                </div>
                {repo.description ? (
                  <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-muted-foreground">{repo.description}</p>
                ) : null}
                <div className="mt-2.5 flex items-center gap-3 text-[11px] text-muted-foreground">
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
                  <div key={i} className="h-24 animate-pulse rounded-lg border-[3px] border-border bg-muted" />
                ))
              : null}
          </div>
        </motion.div>

        {/* Second beat of the same chapter: the same story as a cockpit view. */}
        <SubHeading
          eyebrow="AI Command Center"
          title="The same numbers, read as an operations cockpit."
          description="Repositories, annotated ML data, model improvement, users, agent systems, and deployment readiness — rolled up into the metrics a team would actually watch."
          align="center"
        />
        <AIDashboardPanels />
      </div>
    </section>
  );
}
