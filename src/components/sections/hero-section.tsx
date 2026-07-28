"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Rocket, Sparkles, Star } from "lucide-react";
import { heroSignals } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Marquee } from "@/components/ui/marquee";
import { Magnetic } from "@/components/effects/magnetic";
import { useAudio, useHoverSound } from "@/components/audio/audio-provider";

// Each word gets its own treatment so the title reads as stacked poster type.
const titleWords = [
  { text: "RISHIK", className: "text-pop-coral text-shadow-pop" },
  { text: "MORA", className: "text-outline" },
];

const signalStyles = [
  "bg-pop-lime -rotate-1",
  "bg-pop-cyan rotate-1",
  "bg-pop-marigold -rotate-2",
  "bg-pop-pink rotate-2",
];

const tickerItems = [
  "AI Engineer",
  "Full Stack",
  "LLM Evals",
  "Multi-Agent Systems",
  "Computer Vision",
  "Compilers",
  "Open to Work",
];

export function HeroSection() {
  const { play } = useAudio();
  const hoverSound = useHoverSound();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.25], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);

  // z-20 matters: `scene-3d` sets a perspective, which opens a stacking
  // context. Without an explicit z-index the whole hero paints *under* the
  // fixed multiply grain on body::after, greying out the largest type on the
  // page. Other sections escape it via .section-shell's z-10.
  return (
    <section
      id="top"
      className="scene-3d relative z-20 flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pb-24 pt-32"
    >
      {/* Decorative candy shapes floating behind the content — kept faint and
          pushed to the edges so they frame the type instead of crowding it. */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-[3%] top-[14%] h-20 w-20 animate-float rounded-full border-[3px] border-border bg-pop-lime opacity-45" />
        <div className="absolute right-[5%] top-[22%] h-14 w-14 animate-bounce-soft rounded-md border-[3px] border-border bg-pop-cyan opacity-45" />
        <div className="absolute bottom-[18%] left-[6%] h-12 w-12 animate-wobble border-[3px] border-border bg-pop-pink opacity-45" />
        <div className="absolute bottom-[24%] right-[8%] h-16 w-16 animate-spin-slow border-[3px] border-border bg-pop-marigold opacity-45" />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="container relative z-10 mx-auto grid max-w-7xl items-center gap-12 text-center lg:grid-cols-[1.1fr_0.9fr] lg:text-left"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <Badge variant="coral" className="text-[11px] sm:text-xs">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                AI Engineer
              </Badge>
              <Badge variant="cyan" className="text-[11px] sm:text-xs">
                Full Stack Dev
              </Badge>
              <Badge variant="glow" className="text-[11px] sm:text-xs">
                <Star className="h-3.5 w-3.5" aria-hidden="true" />
                Builder
              </Badge>
            </div>

            <h1
              className="mt-6 max-w-5xl font-display text-[clamp(3rem,11vw,7rem)] font-bold leading-[0.9] tracking-tight lg:mx-0"
              aria-label="Rishik Mora"
            >
              {titleWords.map((word, index) => (
                <motion.span
                  key={word.text}
                  className={`block ${word.className}`}
                  initial={{ opacity: 0, y: 80, rotate: index ? 3 : -3 }}
                  animate={{ opacity: 1, y: 0, rotate: index ? 1 : -1.5 }}
                  transition={{ delay: 0.18 + index * 0.16, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word.text}
                </motion.span>
              ))}
            </h1>

            {/* Highlighter slab under the title. */}
            <div
              className="mx-auto mt-5 h-3 w-56 max-w-full -rotate-1 rounded-full border-[3px] border-border bg-pop-violet lg:mx-0"
              aria-hidden="true"
            />

            <motion.p
              className="mx-auto mt-7 max-w-2xl text-balance rounded-xl border-[3px] border-border bg-card p-4 text-base font-medium leading-7 text-foreground shadow-brutal sm:text-lg sm:leading-8 lg:mx-0"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.8 }}
            >
              Building autonomous agents, LLM evaluation systems, computer vision workflows, compilers, and polished
              full stack products with the intensity of someone already preparing for company-scale work.
            </motion.p>
          </motion.div>

          <motion.div
            className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center lg:justify-start"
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
                  Say Hello
                </a>
              </Button>
            </Magnetic>
          </motion.div>

          <motion.div
            className="mx-auto mt-11 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4 lg:mx-0 lg:max-w-none"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08, delayChildren: 0.95 } },
            }}
          >
            {heroSignals.map((signal, index) => (
              <motion.div
                key={signal}
                className={`rounded-lg border-[3px] border-border px-3 py-3 text-sm font-bold text-pop-ink shadow-brutal transition-transform duration-200 hover:rotate-0 hover:scale-[1.04] ${signalStyles[index % signalStyles.length]}`}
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
            className="mt-10 flex items-center justify-center gap-3 lg:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.7 }}
          >
            <Button asChild variant="paper" size="icon" aria-label="GitHub">
              <a href="https://github.com/rishikmora" target="_blank" rel="noreferrer">
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="paper" size="icon" aria-label="LinkedIn">
              <a href="https://www.linkedin.com/in/rishikmora" target="_blank" rel="noreferrer">
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="paper" size="icon" aria-label="Email">
              <a href="mailto:2005rishik@gmail.com">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </Button>
          </motion.div>
        </div>

        {/* Portrait sits in a stacked, offset frame for physical depth. */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-2xl border-[3px] border-border bg-pop-violet"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 translate-x-2 translate-y-2 rotate-1 rounded-2xl border-[3px] border-border bg-pop-marigold"
            aria-hidden="true"
          />
          <div className="tilt-3d relative overflow-hidden rounded-2xl border-[3px] border-border bg-card">
            {/* Full frame — no crop, no zoom. Intrinsic 3:4 ratio preserved. */}
            <Image
              src="/rishik-speaking.jpg"
              alt="Rishik Mora speaking at a podium, fist raised"
              width={3000}
              height={4000}
              priority
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="h-auto w-full"
            />
          </div>
          <div
            className="absolute -left-3 -top-4 z-10 rotate-[-8deg] rounded-full border-[3px] border-border bg-pop-lime px-3 py-1 font-display text-xs font-bold uppercase shadow-brutal-sm"
            aria-hidden="true"
          >
            Open to work
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        className="relative z-20 mt-12 inline-flex items-center gap-2 rounded-full border-[3px] border-border bg-card px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.18em] text-foreground shadow-brutal transition hover:-translate-y-0.5 hover:bg-pop-lime"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.35, duration: 0.75 }}
      >
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        Scroll down
      </motion.a>

      <div className="absolute inset-x-0 bottom-0 z-20 -rotate-1 scale-105" aria-hidden="true">
        <Marquee items={tickerItems} className="bg-pop-coral text-pop-ink" speed={26} />
      </div>
    </section>
  );
}
