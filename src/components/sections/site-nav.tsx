"use client";

import { motion } from "framer-motion";
import { Download, Sparkles } from "lucide-react";
import { navItems } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/effects/magnetic";
import { useAudio, useHoverSound } from "@/components/audio/audio-provider";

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
        className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-lg border border-border bg-card/85 px-3 shadow-glow backdrop-blur-2xl sm:px-4"
        aria-label="Primary navigation"
      >
        <a href="#top" className="flex min-w-0 items-center gap-2 font-display text-sm font-bold text-foreground" {...hoverSound}>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-primary/30 bg-primary/10 shadow-glow">
            <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">Rishik Mora</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              {...hoverSound}
              onClick={() => play("click")}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-card hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>

        <Magnetic>
          <Button asChild variant="hologram" size="sm" onClick={() => play("click")}>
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
