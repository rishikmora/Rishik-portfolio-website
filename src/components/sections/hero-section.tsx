"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Rocket } from "lucide-react";
import { heroSignals } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Magnetic } from "@/components/effects/magnetic";
import { useAudio, useHoverSound } from "@/components/audio/audio-provider";

const PortraitParallax = dynamic(
  () => import("@/components/three/portrait-parallax").then((mod) => mod.PortraitParallax),
  {
    ssr: false,
    loading: () => <div className="h-[420px] w-full animate-pulse rounded-2xl bg-card sm:h-[520px]" />,
  },
);

const titleWords = ["RISHIK", "MORA"];

export function HeroSection() {
  const { play } = useAudio();
  const hoverSound = useHoverSound();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.25], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pb-20 pt-32"
    >
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#F7F4EC] to-transparent" aria-hidden="true" />
      <motion.div
        style={{ y, opacity }}
        className="container relative z-10 mx-auto grid max-w-7xl items-center gap-12 text-center lg:grid-cols-[1.1fr_0.9fr] lg:text-left"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 28, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Badge variant="glow" className="mb-6 text-[11px] sm:text-xs">
              AI Engineer / Full Stack Developer / Builder
            </Badge>
            <h1
              className="max-w-5xl font-display text-[clamp(2.75rem,10vw,6.5rem)] font-bold leading-[0.95] tracking-tight text-foreground lg:mx-0"
              aria-label="Rishik Mora"
            >
              {titleWords.map((word, index) => (
                <motion.span
                  key={word}
                  className="block text-gradient drop-shadow-[0_4px_28px_rgba(201,100,66,0.18)]"
                  initial={{ opacity: 0, y: 80, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.18 + index * 0.16, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <motion.p
              className="mx-auto mt-8 max-w-2xl text-balance text-base leading-7 text-muted-foreground sm:text-xl sm:leading-8 lg:mx-0"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.8 }}
            >
              Building autonomous agents, LLM evaluation systems, computer vision workflows, compilers, and polished
              full stack products with the intensity of someone already preparing for company-scale work.
            </motion.p>
          </motion.div>

          <motion.div
            className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center lg:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.75 }}
          >
            <Magnetic className="w-full sm:w-auto">
              <Button asChild size="lg" variant="default" className="w-full sm:w-auto" onClick={() => play("click")}>
                <a href="#projects" {...hoverSound}>
                  <Rocket className="h-5 w-5" aria-hidden="true" />
                  Explore Projects
                </a>
              </Button>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto" onClick={() => play("click")}>
                <a href="#contact" {...hoverSound}>
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  Open Contact Portal
                </a>
              </Button>
            </Magnetic>
          </motion.div>

          <motion.div
            className="mx-auto mt-12 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4 lg:mx-0 lg:max-w-none"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08, delayChildren: 0.95 } },
            }}
          >
            {heroSignals.map((signal) => (
              <motion.div
                key={signal}
                className="rounded-lg border border-border bg-card px-3 py-3 text-sm font-medium text-muted-foreground backdrop-blur-xl"
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  show: { opacity: 1, y: 0 },
                }}
              >
                {signal}
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="mt-12 flex items-center justify-center gap-3 lg:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.7 }}
          >
            <Button asChild variant="ghost" size="icon" aria-label="GitHub">
              <a href="https://github.com/rishikmora" target="_blank" rel="noreferrer">
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="LinkedIn">
              <a href="https://www.linkedin.com/in/rishikmora" target="_blank" rel="noreferrer">
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="Email">
              <a href="mailto:2005rishik@gmail.com">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <PortraitParallax />
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-xl transition hover:text-foreground"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.35, duration: 0.75 }}
      >
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        Begin
      </motion.a>
    </section>
  );
}
