import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function formatStat(value: number, suffix = "") {
  return new Intl.NumberFormat("en", {
    maximumFractionDigits: value > 99 ? 0 : 1,
  }).format(value) + suffix;
}
