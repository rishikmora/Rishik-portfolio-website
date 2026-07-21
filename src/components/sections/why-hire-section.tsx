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
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/effects/magnetic";
import { useHoverSound, useAudio } from "@/components/audio/audio-provider";

const reasons = [
  {
    icon: BrainCircuit,
    title: "AI Engineering Depth",
    body: "Multi-agent systems, LLM evaluation, red-teaming, and RAG pipelines — built and shipped, not just studied.",
    color: "#C96442",
  },
  {
    icon: Layers3,
    title: "True Full Stack",
    body: "Frontend polish paired with real backend substance: FastAPI, streaming, Postgres, Redis, and typed product UIs.",
    color: "#A99A6B",
  },
  {
    icon: Zap,
    title: "Real-World Projects",
    body: "Production habits across CI/CD, Docker, Kubernetes, and observability. Projects that actually deploy and run.",
    color: "#8FA37E",
  },
  {
    icon: Users,
    title: "End-to-End Ownership",
    body: "Owned VaccSafe end-to-end at Hexart — ambiguous ML, edge-case data, API delivery, and product presentation.",
    color: "#D9A05B",
  },
  {
    icon: GitBranch,
    title: "Systems Thinking",
    body: "A C++17 compiler with SSA and register allocation, plus distributed systems work in Go. Range across the stack.",
    color: "#8A7B52",
  },
  {
    icon: Rocket,
    title: "Founder-Grade Speed",
    body: "Learns fast and ships faster, operating with the intensity of someone already preparing for company-scale work.",
    color: "#B5532F",
  },
];

const metrics = [
  { value: 10, suffix: "+", label: "Production projects" },
  { value: 19, suffix: "+", label: "Public repositories" },
  { value: 18, suffix: "%", label: "Model error reduction" },
  { value: 100, suffix: "+", label: "DevIQ real users" },
];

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
  return (
    <motion.article
      {...hoverSound}
      className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 backdrop-blur-xl"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.06, duration: 0.6 }}
      whileHover={{ y: -6 }}
    >
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: item.color }}
      />
      <div
        className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-lg border"
        style={{ borderColor: `${item.color}55`, backgroundColor: `${item.color}16` }}
      >
        <Icon className="h-6 w-6" style={{ color: item.color }} aria-hidden="true" />
      </div>
      <h3 className="relative font-display text-lg font-semibold text-foreground">{item.title}</h3>
      <p className="relative mt-2.5 text-sm leading-6 text-muted-foreground">{item.body}</p>
      <div
        className="absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full"
        style={{ background: `linear-gradient(90deg, ${item.color}, transparent)` }}
      />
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
        />

        {/* Metrics band */}
        <motion.div
          className="mb-6 grid grid-cols-2 gap-3 rounded-2xl border border-border bg-card p-5 backdrop-blur-xl sm:grid-cols-4 sm:gap-4 sm:p-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          {metrics.map((m) => (
            <div key={m.label} className="text-center">
              <p className="font-display text-4xl font-bold text-foreground sm:text-5xl" style={{ textShadow: "0 0 20px rgba(201,100,66,0.25)" }}>
                <Metric value={m.value} suffix={m.suffix} />
              </p>
              <p className="mt-1.5 text-xs text-muted-foreground sm:text-sm">{m.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Reason cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, i) => (
            <ReasonCard key={item.title} item={item} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="relative mt-6 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/[0.06] via-transparent to-portal-sand/[0.08] p-8 text-center backdrop-blur-xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute left-1/2 top-0 h-40 w-2/3 -translate-x-1/2 rounded-full bg-primary/12 blur-3xl" aria-hidden="true" />
          <ShieldCheck className="relative mx-auto mb-4 h-8 w-8 text-primary" aria-hidden="true" />
          <h3 className="relative font-display text-2xl font-bold text-foreground sm:text-3xl">
            Ready to add this to your team?
          </h3>
          <p className="relative mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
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
