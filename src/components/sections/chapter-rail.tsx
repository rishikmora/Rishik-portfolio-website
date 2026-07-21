"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAudio } from "@/components/audio/audio-provider";

// The cinematic "chapters" of the experience, mapped to section ids.
const CHAPTERS = [
  { id: "top", label: "Command Center", chapter: "I" },
  { id: "about", label: "Meet Rishik", chapter: "II" },
  { id: "skills", label: "Skill Galaxy", chapter: "III" },
  { id: "projects", label: "Project Universe", chapter: "IV" },
  { id: "github", label: "Live Intelligence", chapter: "V" },
  { id: "timeline", label: "Journey", chapter: "VI" },
  { id: "why-hire", label: "Why Hire", chapter: "VII" },
  { id: "contact", label: "Contact Portal", chapter: "VIII" },
];

export function ChapterRail() {
  const [active, setActive] = React.useState("top");
  const { play } = useAudio();
  const prevActive = React.useRef("top");

  React.useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => !!el,
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the most visible section currently intersecting.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.id;
          setActive(id);
          if (prevActive.current !== id) {
            prevActive.current = id;
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      play("transition");
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      aria-label="Chapter navigation"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-1 lg:flex"
    >
      {CHAPTERS.map((c) => {
        const isActive = active === c.id;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => go(c.id)}
            className="group flex items-center gap-3 py-1.5"
            aria-label={`Go to ${c.label}`}
            aria-current={isActive ? "true" : undefined}
          >
            <AnimatePresence>
              {isActive ? (
                <motion.span
                  className="flex items-center gap-2 rounded-full border border-primary/30 bg-card/90 py-1 pl-2.5 pr-3 text-[11px] font-semibold text-portal-terracotta-dark backdrop-blur-xl"
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="font-display text-primary/70">{c.chapter}</span>
                  {c.label}
                </motion.span>
              ) : (
                <span className="pointer-events-none whitespace-nowrap rounded-full border border-border bg-card/80 px-2.5 py-1 text-[11px] font-medium text-muted-foreground/0 opacity-0 backdrop-blur-xl transition-all duration-200 group-hover:text-muted-foreground group-hover:opacity-100">
                  {c.label}
                </span>
              )}
            </AnimatePresence>
            <span
              className={`relative flex items-center justify-center transition-all duration-300 ${
                isActive ? "h-3 w-3" : "h-2 w-2"
              }`}
            >
              <span
                className={`absolute inset-0 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-primary shadow-[0_0_10px_2px_rgba(201,100,66,0.5)]"
                    : "bg-muted-foreground/25 group-hover:bg-muted-foreground/50"
                }`}
              />
            </span>
          </button>
        );
      })}
    </nav>
  );
}
