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

const metricTiles = ["bg-pop-lime", "bg-pop-cyan", "bg-pop-marigold", "bg-pop-pink"];
const panelTiles = ["bg-pop-marigold", "bg-pop-cyan", "bg-pop-lime", "bg-pop-pink"];

export function AIDashboardSection() {
  return (
    <section id="dashboard" className="section-shell">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="AI Command Center"
          title="A holographic command center built from the resume's real numbers."
          description="The dashboard turns project facts into a product cockpit: public repositories, annotated ML data, model improvement, users, agent systems, and deployment readiness."
          align="center"
          tone="pink"
        />

        <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div
            className="relative overflow-hidden rounded-lg border-[3px] border-border bg-card p-5 shadow-brutal-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(255,77,46,0.10),transparent)] opacity-70 animate-scan" />
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <Badge variant="glow">Operations Layer</Badge>
                <h3 className="mt-4 font-display text-2xl font-bold text-foreground">Rishik Intelligence Grid</h3>
              </div>
              <div className="flex h-12 w-12 rotate-[-6deg] items-center justify-center rounded-md border-[3px] border-border bg-pop-lime shadow-brutal-sm">
                <RadioTower className="h-6 w-6 text-pop-ink" aria-hidden="true" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {dashboardMetrics.map((metric, index) => (
                <div
                  key={metric.label}
                  className={`rounded-lg border-[3px] border-border p-4 text-pop-ink shadow-brutal-sm ${metricTiles[index % metricTiles.length]}`}
                >
                  <p className="text-sm font-bold">{metric.label}</p>
                  <p className="mt-3 font-display text-4xl font-bold">
                    <Counter value={metric.value} suffix={metric.suffix} />
                  </p>
                  <div className="mt-4 h-3 overflow-hidden rounded-full border-[3px] border-border bg-card">
                    <motion.div
                      className="h-full"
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

            <div className="mt-5 rounded-lg border-[3px] border-border bg-pop-cream p-4 shadow-brutal-sm">
              <div className="mb-4 flex items-center gap-2 font-display text-sm font-bold text-foreground">
                <Activity className="h-4 w-4" aria-hidden="true" />
                Active Pipeline
              </div>
              <div className="space-y-3">
                {pipelineSignals.map((label, index) => (
                  <div key={label} className="grid grid-cols-[9rem_1fr] items-center gap-3 text-sm text-muted-foreground">
                    <span>{label}</span>
                    <div className="h-2 overflow-hidden rounded-full bg-border">
                      <motion.div
                        className="h-full rounded-full rainbow-bar"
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
                  className={`rounded-lg border-[3px] border-border p-5 text-pop-ink shadow-brutal transition-transform duration-200 hover:-translate-y-1 ${panelTiles[index % panelTiles.length]}`}
                  initial={{ opacity: 0, x: 26 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.08, duration: 0.65 }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display text-sm font-bold uppercase tracking-[0.16em]">{panel.label}</p>
                      <p className="mt-2 font-display text-2xl font-bold">{panel.value}</p>
                    </div>
                    <div className="flex h-12 w-12 rotate-[-6deg] items-center justify-center rounded-md border-[3px] border-border bg-card shadow-brutal-sm">
                      <Icon className="h-6 w-6 text-foreground" aria-hidden="true" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
            <motion.div
              className="rounded-lg border-[3px] border-border bg-pop-ink p-5 text-pop-cream shadow-brutal-lg"
              initial={{ opacity: 0, x: 26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: 0.32, duration: 0.65 }}
            >
              <div className="mb-4 flex items-center gap-2 font-display text-sm font-bold text-pop-cream">
                <BrainCircuit className="h-4 w-4" aria-hidden="true" />
                Neural Trace
              </div>
              <div className="grid grid-cols-12 gap-1.5">
                {Array.from({ length: 72 }, (_, index) => (
                  <motion.span
                    key={index}
                    className="h-6 rounded-sm bg-pop-lime"
                    animate={{ opacity: [0.25, 1, 0.25], backgroundColor: ["rgba(255,77,46,0.35)", "rgba(34,224,232,0.6)", "rgba(199,255,61,0.55)"] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: index * 0.025 }}
                  />
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-pop-cream/80">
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
