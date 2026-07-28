"use client";

import dynamic from "next/dynamic";
import * as React from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading, SubHeading } from "@/components/section-heading";
import { AchievementsGrid } from "@/components/sections/achievements-section";
import { journey } from "@/lib/data";

const TimelineOrbitScene = dynamic(
  () => import("@/components/three/timeline-orbit-scene").then((mod) => mod.TimelineOrbitScene),
  {
    ssr: false,
    loading: () => <div className="h-[360px] rounded-lg border border-border bg-card" />,
  },
);

// Cycled per journey step so each card carries its own accent.
// `ink` is carried per-step because violet is too dark to take ink text at
// this size — it needs the paper foreground to stay readable.
const stepStyles = [
  { tint: "bg-pop-coral", ink: "text-pop-ink", tilt: "-rotate-1" },
  { tint: "bg-pop-marigold", ink: "text-pop-ink", tilt: "rotate-1" },
  { tint: "bg-pop-lime", ink: "text-pop-ink", tilt: "-rotate-1" },
  { tint: "bg-pop-cyan", ink: "text-pop-ink", tilt: "rotate-1" },
  { tint: "bg-pop-pink", ink: "text-pop-ink", tilt: "-rotate-2" },
  { tint: "bg-pop-violet", ink: "text-pop-paper", tilt: "rotate-1" },
];

export function TimelineSection() {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".timeline-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 42, rotateX: 10 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
            },
          },
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="timeline" ref={rootRef} className="section-shell">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Journey & Proof"
          title="From CSE fundamentals to AI-native systems — and the proof behind it."
          description="The path follows the resume directly: education, full stack depth, Hexart internship work, project ownership, and AI systems — each stage backed by the achievements below."
          align="center"
          tone="cyan"
        />
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="sticky top-28 min-w-0 overflow-hidden rounded-lg border-[3px] border-border bg-card shadow-brutal-lg max-lg:static">
            <TimelineOrbitScene />
          </div>
          <div className="relative">
            {/* Chunky outlined spine instead of a hairline gradient. */}
            <div
              className="absolute left-3 top-0 h-full w-2.5 rounded-full border-[3px] border-border rainbow-bar"
              aria-hidden="true"
            />
            <div className="space-y-6 pl-12">
              {journey.map((item, index) => {
                const step = stepStyles[index % stepStyles.length];
                return (
                  <motion.article
                    key={item.stage}
                    className={`timeline-card relative rounded-lg border-[3px] border-border bg-card p-5 shadow-brutal-lg ${step.tilt}`}
                    whileHover={{ y: -6, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 240, damping: 22 }}
                  >
                    {/* Numbered node sitting on the spine. */}
                    <span
                      className={`absolute -left-[2.55rem] top-5 flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-border font-display text-sm font-bold text-pop-ink shadow-brutal-sm ${step.tint}`}
                    >
                      {index + 1}
                    </span>
                    <p
                      className={`inline-block rounded-full border-[3px] border-border px-2.5 py-0.5 font-display text-xs font-bold uppercase tracking-[0.16em] ${step.ink} ${step.tint}`}
                    >
                      {item.stage}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-bold text-foreground">{item.title}</h3>
                    <p className="mt-3 text-sm font-medium leading-6 text-muted-foreground">{item.description}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Second beat of the same chapter: the proof points behind the path. */}
        <SubHeading
          eyebrow="Achievement Showcase"
          title="Signals of leadership, execution, and technical range."
          description="Resume-backed proof points: internship ownership, CSE fundamentals, agent systems, LLM evals, compiler engineering, and a fast-growing public GitHub body of work."
          align="center"
        />
        <AchievementsGrid />
      </div>
    </section>
  );
}
