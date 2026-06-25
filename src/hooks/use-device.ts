"use client";

import * as React from "react";

export type DeviceTier = "low" | "mid" | "high";

export type DeviceInfo = {
  isMobile: boolean;
  isTablet: boolean;
  isTouch: boolean;
  tier: DeviceTier;
  reducedMotion: boolean;
  width: number;
};

// Single hook that drives both layout (isMobile/isTablet) and performance
// (tier) decisions across the app. SSR-safe: returns sensible defaults until
// mounted, then updates on resize (debounced).
export function useDevice(): DeviceInfo {
  const [info, setInfo] = React.useState<DeviceInfo>({
    isMobile: false,
    isTablet: false,
    isTouch: false,
    tier: "high",
    reducedMotion: false,
    width: 1280,
  });

  React.useEffect(() => {
    const compute = (): DeviceInfo => {
      const width = window.innerWidth;
      const isMobile = width < 768;
      const isTablet = width >= 768 && width < 1024;
      const isTouch =
        "ontouchstart" in window ||
        (navigator.maxTouchPoints ?? 0) > 0 ||
        window.matchMedia("(pointer: coarse)").matches;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Heuristic performance tier from cores + memory + screen size.
      const cores = navigator.hardwareConcurrency ?? 4;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
      let tier: DeviceTier = "high";
      if (isMobile || cores <= 4 || memory <= 4) tier = "mid";
      if ((isMobile && (cores <= 4 || memory <= 3)) || cores <= 2 || memory <= 2) tier = "low";
      if (reducedMotion) tier = "low";

      return { isMobile, isTablet, isTouch, tier, reducedMotion, width };
    };

    setInfo(compute());

    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setInfo(compute()));
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);

  return info;
}
