"use client";

import { useEffect, useRef } from "react";

/**
 * Zero-latency custom cursor.
 *
 * Deliberately bypasses framer-motion. The ring used to be driven by a spring,
 * which by design trails the pointer, and every `pointermove` also pushed React
 * state. Here the position is written straight to a compositor-only `transform`
 * inside the input handler — no spring, no animation-frame hop, no React
 * re-render — so the ring lands with the pointer even while the WebGL scenes
 * are busy on the main thread.
 */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Touch devices have no pointer to follow.
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const el = ref.current;
    if (!el) return;

    let shown = false;

    const move = (event: PointerEvent) => {
      el.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      if (!shown) {
        shown = true;
        el.style.opacity = "1";
      }
    };

    const leave = () => {
      shown = false;
      el.style.opacity = "0";
    };

    // `passive` lets the browser dispatch without waiting on preventDefault.
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", leave);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden h-9 w-9 rounded-full border-[3px] border-border md:block"
      style={{
        // Parked off-screen until the first move, so it never flashes at 0,0.
        transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
        opacity: 0,
        willChange: "transform",
      }}
    >
      <div className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-border bg-pop-coral" />
    </div>
  );
}
