"use client";

import * as React from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { achievements } from "@/lib/data";

function AchievementCard({ item }: { item: (typeof achievements)[number] }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const Icon = item.icon;
  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${item.color}22, transparent 42%)`;

  const onMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  return (
    <motion.article
      className="group relative min-h-[220px] overflow-hidden rounded-lg border border-border bg-card p-5 backdrop-blur-xl"
      onMouseMove={onMouseMove}
      whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
      transition={{ type: "spring", stiffness: 230, damping: 22 }}
    >
      <motion.div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background }} />
      <div
        className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-md border"
        style={{ borderColor: `${item.color}55`, backgroundColor: `${item.color}16` }}
      >
        <Icon className="h-6 w-6" style={{ color: item.color }} aria-hidden="true" />
      </div>
      <h3 className="relative font-display text-xl font-semibold tracking-normal text-foreground">{item.title}</h3>
      <p className="relative mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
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
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item) => (
            <AchievementCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
