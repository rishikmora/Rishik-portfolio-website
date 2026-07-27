"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BrainCircuit, Cpu, Layers3, Zap } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { resumeHighlights } from "@/lib/data";

const traits = [
  { label: "LLM Systems", icon: BrainCircuit, tint: "bg-pop-lime", tilt: "-rotate-1" },
  { label: "Full Stack Delivery", icon: Layers3, tint: "bg-pop-cyan", tilt: "rotate-1" },
  { label: "Computer Vision", icon: Zap, tint: "bg-pop-marigold", tilt: "rotate-1" },
  { label: "Compiler Engineering", icon: Cpu, tint: "bg-pop-pink", tilt: "-rotate-1" },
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
            {/* Offset backing plates read as physical layers behind the canvas. */}
            <div
              className="absolute inset-0 translate-x-4 translate-y-4 -rotate-2 rounded-2xl border-[3px] border-border bg-pop-cyan"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl border-[3px] border-border bg-card">
              {/* Full frame — no crop, no zoom. Intrinsic 3:4 ratio preserved. */}
              <Image
                src="/rishik-fest.jpg"
                alt="Rishik Mora at a college fest wearing sunglasses"
                width={3000}
                height={4000}
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="h-auto w-full min-w-0"
              />
            </div>
          </motion.div>

          <div>
            <SectionHeading
              eyebrow="About Me"
              title="A CSE builder turning AI ambition into working systems."
              description="Rishik Mora is a CMR College of Engineering and Technology CSE student and Hexart Full Stack Developer and ML Intern, with a portfolio spanning autonomous agents, LLM evals, computer vision, compilers, and developer intelligence."
              tone="cyan"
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
                    className={`rounded-lg border-[3px] border-border p-4 text-pop-ink shadow-brutal transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${trait.tint} ${trait.tilt}`}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      show: { opacity: 1, y: 0 },
                    }}
                  >
                    <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md border-[3px] border-border bg-card">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="font-display text-lg font-bold">{trait.label}</p>
                  </motion.div>
                );
              })}
            </motion.div>
            <div className="relative mt-6 space-y-3 rounded-lg border-[3px] border-border bg-card p-5 shadow-brutal-lg">
              <div
                className="absolute -right-3 -top-4 rotate-[8deg] rounded-full border-[3px] border-border bg-pop-violet px-3 py-1 font-display text-xs font-bold uppercase text-pop-paper shadow-brutal-sm"
                aria-hidden="true"
              >
                Receipts
              </div>
              {resumeHighlights.map((highlight) => (
                <div key={highlight} className="flex gap-3 text-sm font-medium leading-6 text-foreground">
                  <span
                    className="mt-1.5 h-3 w-3 shrink-0 rounded-full border-[3px] border-border bg-pop-lime"
                    aria-hidden="true"
                  />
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
