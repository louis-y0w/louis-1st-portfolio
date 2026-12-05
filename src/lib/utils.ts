import clsx, { type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Wraps `v` into the half-open range [min, max). */
export function wrap(v: number, min: number, max: number) {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
}

export function pad(n: number, size = 2) {
  return String(n).padStart(size, "0");
}

/** Picks black or white text for a given background hex. */
export function readableOn(hex: string) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.55 ? "#16121B" : "#F6F1E8";
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
