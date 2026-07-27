"use client";

import * as React from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { achievements } from "@/lib/data";

function AchievementCard({ item, index }: { item: (typeof achievements)[number]; index: number }) {
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const Icon = item.icon;
  // Cursor-following sheen, kept subtle so it reads over the solid fill.
  const background = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.55), transparent 45%)`;

  const onMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  // Alternating tilt keeps the grid from looking mechanical.
  const tilt = index % 3 === 0 ? "-rotate-1" : index % 3 === 1 ? "rotate-1" : "-rotate-2";

  return (
    <motion.article
      className={`group relative min-h-[220px] overflow-hidden rounded-lg border-[3px] border-border p-5 text-pop-ink shadow-brutal-lg ${tilt}`}
      style={{ backgroundColor: item.color }}
      onMouseMove={onMouseMove}
      whileHover={{ y: -10, rotate: 0, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 230, damping: 22 }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background }}
        aria-hidden="true"
      />
      <div className="relative mb-5 flex h-14 w-14 rotate-[-6deg] items-center justify-center rounded-md border-[3px] border-border bg-card shadow-brutal-sm transition-transform group-hover:rotate-0">
        <Icon className="h-6 w-6 text-foreground" aria-hidden="true" />
      </div>
      <h3 className="relative font-display text-xl font-bold">{item.title}</h3>
      <p className="relative mt-3 text-sm font-medium leading-6">{item.description}</p>
    </motion.article>
  );
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="section-shell">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Achievement Showcase"
          title="Signals of leadership, execution, and technical range."
          description="These are the resume-backed proof points: internship ownership, CSE fundamentals, agent systems, LLM evals, compiler engineering, and a fast-growing public GitHub body of work."
          align="center"
          tone="violet"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, index) => (
            <AchievementCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
