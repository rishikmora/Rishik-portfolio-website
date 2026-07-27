"use client";

import dynamic from "next/dynamic";
import * as React from "react";
import { motion } from "framer-motion";
import { Orbit, Radar } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { LazyMount } from "@/components/effects/lazy-mount";
import { skills } from "@/lib/data";

const SkillsGalaxyScene = dynamic(
  () => import("@/components/three/skills-galaxy-scene").then((mod) => mod.SkillsGalaxyScene),
  {
    ssr: false,
    loading: () => <div className="h-[520px] rounded-lg border border-border bg-card" />,
  },
);

export function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = React.useState(skills[0]);

  return (
    <section id="skills" className="section-shell">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills Galaxy"
          title="A live map of the stack behind the resume."
          description="Each node maps to a real build: compiler internals, FastAPI inference, SSE agent streams, LLM eval gates, Supabase dashboards, and production deployment habits."
          align="center"
          tone="lime"
        />

        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            className="relative min-w-0 overflow-hidden rounded-lg border-[3px] border-border bg-card shadow-brutal-lg"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute left-5 top-5 z-10 flex -rotate-2 items-center gap-2 rounded-full border-[3px] border-border bg-pop-lime px-3 py-1.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-pop-ink shadow-brutal-sm">
              <Orbit className="h-4 w-4" aria-hidden="true" />
              Orbit Mode
            </div>
            <LazyMount
              fallback={<div className="h-[520px] w-full animate-pulse rounded-lg bg-card sm:h-[640px]" />}
            >
              <SkillsGalaxyScene selectedSkill={selectedSkill} onSelect={setSelectedSkill} />
            </LazyMount>
          </motion.div>

          <motion.aside
            className="hologram-border rounded-lg bg-card p-6 backdrop-blur-xl"
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
          >
            <div className="flex items-center justify-between gap-4">
              <Badge variant="glow">{selectedSkill.category}</Badge>
              <Radar className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <h3
              className="mt-5 font-display text-5xl font-bold text-foreground"
              style={{ textShadow: `4px 4px 0 ${selectedSkill.color}` }}
            >
              {selectedSkill.name}
            </h3>
            <p className="mt-4 text-base font-medium leading-7 text-muted-foreground">{selectedSkill.summary}</p>
            <div className="mt-7">
              <div className="mb-2 flex justify-between font-display text-sm font-bold text-foreground">
                <span>Operational depth</span>
                <span>{selectedSkill.level}%</span>
              </div>
              {/* Outlined meter so the fill reads as a solid block, not a gradient. */}
              <div className="h-5 overflow-hidden rounded-full border-[3px] border-border bg-card">
                <motion.div
                  key={selectedSkill.name}
                  className="h-full border-r-[3px] border-border"
                  style={{ backgroundColor: selectedSkill.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${selectedSkill.level}%` }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-2.5">
              {skills.map((skill) => {
                const active = selectedSkill.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    aria-pressed={active}
                    className={`rounded-full border-[3px] border-border px-3 py-2 text-left font-display text-sm font-bold transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal ${
                      active ? "text-pop-ink shadow-brutal" : "bg-card text-foreground shadow-brutal-sm"
                    }`}
                    style={active ? { backgroundColor: skill.color } : undefined}
                    onClick={() => setSelectedSkill(skill)}
                  >
                    {skill.name}
                  </button>
                );
              })}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
