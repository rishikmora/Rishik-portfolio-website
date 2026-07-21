"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { BrainCircuit, Cpu, Layers3, Zap } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { resumeHighlights } from "@/lib/data";

const PortraitParallax = dynamic(
  () => import("@/components/three/portrait-parallax").then((mod) => mod.PortraitParallax),
  {
    ssr: false,
    loading: () => <div className="h-[440px] w-full animate-pulse rounded-lg border border-border bg-card" />,
  },
);

const traits = [
  { label: "LLM Systems", icon: BrainCircuit },
  { label: "Full Stack Delivery", icon: Layers3 },
  { label: "Computer Vision", icon: Zap },
  { label: "Compiler Engineering", icon: Cpu },
];

export function AboutSection() {
  return (
    <section id="about" className="section-shell">
      <div className="container relative mx-auto max-w-7xl">
        <div className="absolute inset-0 -z-10 grid-mask opacity-30" aria-hidden="true" />
        <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-x-10 bottom-10 h-28 rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
            <PortraitParallax className="h-[440px] w-full min-w-0 sm:h-[520px]" />
          </motion.div>

          <div>
            <SectionHeading
              eyebrow="About Me"
              title="A CSE builder turning AI ambition into working systems."
              description="Rishik Mora is a CMR College of Engineering and Technology CSE student and Hexart Full Stack Developer and ML Intern, with a portfolio spanning autonomous agents, LLM evals, computer vision, compilers, and developer intelligence."
              className="mx-0 mb-8"
            />
            <motion.div
              className="grid gap-3 sm:grid-cols-2"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.08 } },
              }}
            >
              {traits.map((trait) => {
                const Icon = trait.icon;
                return (
                  <motion.div
                    key={trait.label}
                    className="hologram-border rounded-lg bg-card p-4 backdrop-blur-xl"
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      show: { opacity: 1, y: 0 },
                    }}
                  >
                    <Icon className="mb-4 h-5 w-5 text-primary" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold text-foreground">{trait.label}</p>
                  </motion.div>
                );
              })}
            </motion.div>
            <div className="mt-6 space-y-2 rounded-lg border border-border bg-card p-4 backdrop-blur-xl">
              {resumeHighlights.map((highlight) => (
                <div key={highlight} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-glow" aria-hidden="true" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {["LLM Evals", "Multi-Agent Systems", "YOLOv8", "FastAPI", "Docker", "Distributed Systems"].map((tag) => (
                <Badge key={tag} variant="muted">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
