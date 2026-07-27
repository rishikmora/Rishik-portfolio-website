"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="rainbow-bar fixed left-0 top-0 z-50 h-2 w-full origin-left border-b-[3px] border-border"
      style={{ scaleX }}
    />
  );
}
