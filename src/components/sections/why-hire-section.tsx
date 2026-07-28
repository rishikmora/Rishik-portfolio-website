"use client";

import * as React from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import {
  BrainCircuit,
  Layers3,
  Rocket,
  Users,
  Zap,
  GitBranch,
  ShieldCheck,
  Send,
} from "lucide-react";
import { SectionHeading, SubHeading } from "@/components/section-heading";
import { TestimonialsGrid } from "@/components/sections/testimonials-section";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/effects/magnetic";
import { useHoverSound, useAudio } from "@/components/audio/audio-provider";

const reasons = [
  {
    icon: BrainCircuit,
    title: "AI Engineering Depth",
    body: "Multi-agent systems, LLM evaluation, red-teaming, and RAG pipelines — built and shipped, not just studied.",
    color: "#FF4D2E",
  },
  {
    icon: Layers3,
    title: "True Full Stack",
    body: "Frontend polish paired with real backend substance: FastAPI, streaming, Postgres, Redis, and typed product UIs.",
    color: "#22E0E8",
  },
  {
    icon: Zap,
    title: "Real-World Projects",
    body: "Production habits across CI/CD, Docker, Kubernetes, and observability. Projects that actually deploy and run.",
    color: "#C7FF3D",
  },
  {
    icon: Users,
    title: "End-to-End Ownership",
    body: "Owned VaccSafe end-to-end at Hexart — ambiguous ML, edge-case data, API delivery, and product presentation.",
    color: "#FFC53D",
  },
  {
    icon: GitBranch,
    title: "Systems Thinking",
    body: "A C++17 compiler with SSA and register allocation, plus distributed systems work in Go. Range across the stack.",
    color: "#7A3CF0",
  },
  {
    icon: Rocket,
    title: "Founder-Grade Speed",
    body: "Learns fast and ships faster, operating with the intensity of someone already preparing for company-scale work.",
    color: "#FF2E93",
  },
];

const metrics = [
  { value: 10, suffix: "+", label: "Production projects" },
  { value: 19, suffix: "+", label: "Public repositories" },
  { value: 18, suffix: "%", label: "Model error reduction" },
  { value: 100, suffix: "+", label: "DevIQ real users" },
];

const metricTints = ["bg-pop-lime", "bg-pop-cyan", "bg-pop-marigold", "bg-pop-pink"];

function Metric({ value, suffix }: { value: number; suffix: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => `${Math.round(v)}${suffix}`);
  React.useEffect(() => {
    if (inView) {
      const c = animate(mv, value, { duration: 1.5, ease: [0.22, 1, 0.36, 1] });
      return c.stop;
    }
  }, [inView, mv, value]);
  return <motion.span ref={ref}>{text}</motion.span>;
}

function ReasonCard({ item, index }: { item: (typeof reasons)[number]; index: number }) {
  const Icon = item.icon;
  const hoverSound = useHoverSound();
  const tilt = index % 3 === 0 ? "-rotate-1" : index % 3 === 1 ? "rotate-1" : "-rotate-2";

  return (
    <motion.article
      {...hoverSound}
      className={`group relative overflow-hidden rounded-xl border-[3px] border-border bg-card p-6 shadow-brutal-lg ${tilt}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.06, duration: 0.6 }}
      whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
    >
      {/* Colour block slides up to fill the card on hover. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-0 transition-all duration-300 group-hover:h-full"
        style={{ backgroundColor: item.color }}
        aria-hidden="true"
      />
      <div
        className="relative mb-5 flex h-14 w-14 rotate-[-6deg] items-center justify-center rounded-lg border-[3px] border-border shadow-brutal-sm transition-transform group-hover:rotate-0"
        style={{ backgroundColor: item.color }}
      >
        <Icon className="h-6 w-6 text-pop-ink" aria-hidden="true" />
      </div>
      <h3 className="relative font-display text-xl font-bold text-foreground">{item.title}</h3>
      <p className="relative mt-2.5 text-sm font-medium leading-6 text-muted-foreground group-hover:text-pop-ink">
        {item.body}
      </p>
    </motion.article>
  );
}

export function WhyHireSection() {
  const hoverSound = useHoverSound();
  const { play } = useAudio();

  return (
    <section id="why-hire" className="section-shell">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why Hire Rishik"
          title="The case, made in signals a recruiter can verify in five minutes."
          description="Every claim below maps to something real on the resume or GitHub — AI depth, full stack execution, leadership, and the speed to compound all of it."
          align="center"
          tone="coral"
        />

        {/* Metrics band */}
        <motion.div
          className="mb-8 grid grid-cols-2 gap-4 rounded-2xl border-[3px] border-border bg-card p-5 shadow-brutal-xl sm:grid-cols-4 sm:p-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          {metrics.map((m, index) => (
            <div
              key={m.label}
              className={`rounded-lg border-[3px] border-border p-3 text-center text-pop-ink shadow-brutal-sm ${metricTints[index % metricTints.length]}`}
            >
              <p className="font-display text-4xl font-bold sm:text-5xl">
                <Metric value={m.value} suffix={m.suffix} />
              </p>
              <p className="mt-1.5 text-xs font-bold sm:text-sm">{m.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Reason cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, i) => (
            <ReasonCard key={item.title} item={item} index={i} />
          ))}
        </div>

        {/* Second beat of the same chapter: supporting signal cards. */}
        <SubHeading
          eyebrow="Signal Cards"
          title="What collaborators would point to first."
          description="Until named endorsements are in place, these frame the observable strengths from the resume and public GitHub work."
          align="center"
        />
        <TestimonialsGrid />

        {/* CTA closes the whole hire case — reasons, signals, then the ask. */}
        <motion.div
          className="relative mt-8 overflow-hidden rounded-2xl border-[3px] border-border bg-pop-violet p-8 text-center text-pop-paper shadow-brutal-xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="pointer-events-none absolute inset-0 pattern-stripes opacity-40" aria-hidden="true" />
          <span className="relative mx-auto mb-4 flex h-14 w-14 rotate-[-6deg] items-center justify-center rounded-lg border-[3px] border-border bg-pop-lime shadow-brutal-sm">
            <ShieldCheck className="h-7 w-7 text-pop-ink" aria-hidden="true" />
          </span>
          <h3 className="relative font-display text-3xl font-bold sm:text-4xl">
            Ready to add this to your team?
          </h3>
          <p className="relative mx-auto mt-3 max-w-xl text-sm font-medium leading-6 sm:text-base">
            Rishik is open to AI engineering roles, internships, and ambitious product work. The fastest path is a direct message.
          </p>
          <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <Button asChild size="lg" onClick={() => play("click")}>
                <a href="mailto:2005rishik@gmail.com" {...hoverSound}>
                  <Send className="h-5 w-5" aria-hidden="true" />
                  Start a conversation
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="hologram" onClick={() => play("click")}>
                <a href="/rishik-mora-resume.pdf" download {...hoverSound}>
                  Download résumé
                </a>
              </Button>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
