"use client";

import { motion } from "framer-motion";
import { Download, Sparkles } from "lucide-react";
import { navItems } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/effects/magnetic";
import { useAudio, useHoverSound } from "@/components/audio/audio-provider";

// Cycled through the nav links so each hover lands on a different candy colour.
const hoverTints = [
  "hover:bg-pop-coral",
  "hover:bg-pop-cyan",
  "hover:bg-pop-lime",
  "hover:bg-pop-marigold",
  "hover:bg-pop-pink",
  "hover:bg-pop-violet hover:text-pop-paper",
  "hover:bg-pop-coral",
];

export function SiteNav() {
  const { play } = useAudio();
  const hoverSound = useHoverSound();

  return (
    <motion.header
      className="fixed left-0 right-0 top-4 z-40 px-4"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border-[3px] border-border bg-card px-3 shadow-brutal-lg sm:px-4"
        aria-label="Primary navigation"
      >
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2 font-display text-sm font-bold text-foreground"
          {...hoverSound}
        >
          <span className="flex h-10 w-10 shrink-0 rotate-[-6deg] items-center justify-center rounded-md border-[3px] border-border bg-pop-coral shadow-brutal-sm transition-transform hover:rotate-0">
            <Sparkles className="h-4 w-4 text-pop-ink" aria-hidden="true" />
          </span>
          <span className="hidden text-base sm:inline">Rishik Mora</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              {...hoverSound}
              onClick={() => play("click")}
              className={`rounded-full border-[3px] border-transparent px-3 py-1.5 font-display text-sm font-semibold text-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-border hover:shadow-brutal-sm ${hoverTints[index % hoverTints.length]}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <Magnetic>
          <Button asChild variant="lime" size="sm" onClick={() => play("click")}>
            <a href="/rishik-mora-resume.pdf" download {...hoverSound}>
              <Download className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Resume</span>
            </a>
          </Button>
        </Magnetic>
      </nav>
    </motion.header>
  );
}
