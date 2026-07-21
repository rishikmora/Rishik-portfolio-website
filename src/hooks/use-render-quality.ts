"use client";

import * as React from "react";
import { useDevice } from "@/hooks/use-device";

export type RenderQuality = {
  dpr: [number, number];
  antialias: boolean;
  powerPreference: "high-performance" | "low-power" | "default";
  frameloop: "always" | "demand";
  particleScale: number;
  effectsEnabled: boolean;
  videoAllowed: boolean;
  reducedMotion: boolean;
};

// Same tier thresholds useDevice() already drives on the background scene
// (universe-scene.tsx) — applied here so the secondary canvases (skill
// galaxy, project universe, timeline orbit, avatar hologram) scale down on
// low-end hardware instead of always rendering at full quality.
export function useRenderQuality(): RenderQuality {
  const { tier, reducedMotion } = useDevice();

  return React.useMemo<RenderQuality>(() => {
    switch (tier) {
      case "low":
        return {
          dpr: [1, 1.3],
          antialias: false,
          powerPreference: "low-power",
          frameloop: reducedMotion ? "demand" : "always",
          particleScale: 0.35,
          effectsEnabled: false,
          videoAllowed: false,
          reducedMotion,
        };
      case "mid":
        return {
          dpr: [1, 1.5],
          antialias: true,
          powerPreference: "high-performance",
          frameloop: reducedMotion ? "demand" : "always",
          particleScale: 0.65,
          effectsEnabled: true,
          videoAllowed: true,
          reducedMotion,
        };
      default:
        return {
          dpr: [1, 1.8],
          antialias: true,
          powerPreference: "high-performance",
          frameloop: reducedMotion ? "demand" : "always",
          particleScale: 1,
          effectsEnabled: true,
          videoAllowed: true,
          reducedMotion,
        };
    }
  }, [tier, reducedMotion]);
}
