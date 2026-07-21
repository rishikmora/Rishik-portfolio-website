"use client";

import * as React from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { Activity, BrainCircuit, Cpu, RadioTower } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { dashboardMetrics, pipelineSignals, signalPanels } from "@/lib/data";
import { formatStat } from "@/lib/utils";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const progress = useMotionValue(0);
  const rounded = useTransform(progress, (latest) => formatStat(latest, suffix));

  React.useEffect(() => {
    if (!inView) return;
    const controls = animate(progress, value, {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [inView, progress, value]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

export function AIDashboardSection() {
  return (
    <section id="dashboard" className="section-shell">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="AI Command Center"
          title="A holographic command center built from the resume's real numbers."
          description="The dashboard turns project facts into a product cockpit: public repositories, annotated ML data, model improvement, users, agent systems, and deployment readiness."
          align="center"
        />

        <div className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div
            className="relative overflow-hidden rounded-lg border border-border bg-card p-5 backdrop-blur-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(201,100,66,0.05),transparent)] opacity-70 animate-scan" />
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <Badge variant="glow">Operations Layer</Badge>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-normal text-foreground">Rishik Intelligence Grid</h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-md border border-primary/30 bg-primary/10">
                <RadioTower className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {dashboardMetrics.map((metric) => (
                <div key={metric.label} className="rounded-lg border border-border bg-muted/60 p-4">
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="mt-3 font-display text-4xl font-bold tracking-normal text-foreground" style={{ textShadow: `0 0 18px ${metric.tone}33` }}>
                    <Counter value={metric.value} suffix={metric.suffix} />
                  </p>
                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-border">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: metric.tone }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.min(metric.value * 8, 100)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1 }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-lg border border-border bg-muted/60 p-4">
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <Activity className="h-4 w-4 text-primary" aria-hidden="true" />
                Active Pipeline
              </div>
              <div className="space-y-3">
                {pipelineSignals.map((label, index) => (
                  <div key={label} className="grid grid-cols-[9rem_1fr] items-center gap-3 text-sm text-muted-foreground">
                    <span>{label}</span>
                    <div className="h-2 overflow-hidden rounded-full bg-border">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-primary via-portal-terracotta-dark to-portal-sand"
                        initial={{ width: "8%" }}
                        whileInView={{ width: `${78 + index * 5}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 1.2 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {signalPanels.map((panel, index) => {
              const Icon = panel.icon;
              return (
                <motion.div
                  key={panel.label}
                  className="rounded-lg border border-border bg-card p-5 backdrop-blur-xl"
                  initial={{ opacity: 0, x: 26 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.08, duration: 0.65 }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.16em] text-muted-foreground">{panel.label}</p>
                      <p className="mt-2 font-display text-2xl font-semibold tracking-normal text-foreground">{panel.value}</p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-md border border-primary/28 bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
            <motion.div
              className="rounded-lg border border-border bg-card p-5 backdrop-blur-xl"
              initial={{ opacity: 0, x: 26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: 0.32, duration: 0.65 }}
            >
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <BrainCircuit className="h-4 w-4 text-primary" aria-hidden="true" />
                Neural Trace
              </div>
              <div className="grid grid-cols-12 gap-1.5">
                {Array.from({ length: 72 }, (_, index) => (
                  <motion.span
                    key={index}
                    className="h-6 rounded-sm bg-primary/10"
                    animate={{ opacity: [0.25, 1, 0.25], backgroundColor: ["rgba(201,100,66,0.12)", "rgba(169,154,107,0.4)", "rgba(143,163,126,0.25)"] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: index * 0.025 }}
                  />
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                Reasoning loop synchronized
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
