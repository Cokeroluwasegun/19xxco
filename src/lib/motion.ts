/**
 * One motion language for the whole site.
 * GSAP, Framer Motion and the 3D scene all pull from these values.
 */

export type Bezier = [number, number, number, number];

export const ease = {
  /** Default exit/settle curve — fast start, long glide. */
  out: [0.16, 1, 0.3, 1] as Bezier,
  /** Symmetric curve for state swaps and hovers. */
  inOut: [0.65, 0, 0.35, 1] as Bezier,
  /** Small UI feedback. */
  micro: [0.33, 1, 0.68, 1] as Bezier,
};

export const duration = {
  fast: 0.3,
  base: 0.6,
  slow: 1.2,
} as const;

/** GSAP equivalents of the cubic-beziers above. */
export const gsapEase = {
  out: "expo.out",
  inOut: "power2.inOut",
  micro: "power3.out",
} as const;

/** Frame-rate independent damping factor for useFrame. */
export function damp(current: number, target: number, lambda: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

/** 0 → 1 progress between two edges, clamped. */
export function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function mapRange(value: number, inMin: number, inMax: number, outMin: number, outMax: number) {
  const t = clamp01((value - inMin) / (inMax - inMin || 1));
  return outMin + (outMax - outMin) * t;
}

/** Smooth 0→1→0 envelope. */
export function pulse(t: number) {
  return Math.sin(clamp01(t) * Math.PI);
}
