"use client";

import dynamic from "next/dynamic";
import * as React from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "@/components/section-heading";
import { journey } from "@/lib/data";

const TimelineOrbitScene = dynamic(
  () => import("@/components/three/timeline-orbit-scene").then((mod) => mod.TimelineOrbitScene),
  {
    ssr: false,
    loading: () => <div className="h-[360px] rounded-lg border border-border bg-card" />,
  },
);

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
          eyebrow="Experience Timeline"
          title="A scroll-driven journey from CSE fundamentals to AI-native systems."
          description="The path now follows the resume directly: education, full stack depth, Hexart internship work, project ownership, AI systems, and founder-grade ambition."
          align="center"
        />
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="sticky top-28 min-w-0 overflow-hidden rounded-lg border border-border bg-card shadow-glow backdrop-blur-xl max-lg:static">
            <TimelineOrbitScene />
          </div>
          <div className="relative">
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary via-portal-sand to-transparent" aria-hidden="true" />
            <div className="space-y-5 pl-10">
              {journey.map((item, index) => (
                <motion.article
                  key={item.stage}
                  className="timeline-card rounded-lg border border-border bg-card p-5 backdrop-blur-xl"
                  whileHover={{ y: -4, rotateX: 2, rotateY: -2 }}
                  transition={{ type: "spring", stiffness: 240, damping: 22 }}
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md border border-primary/30 bg-primary/10 font-display text-sm font-bold text-portal-terracotta-dark">
                      {index + 1}
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-portal-terracotta-dark">{item.stage}</p>
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-normal text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
