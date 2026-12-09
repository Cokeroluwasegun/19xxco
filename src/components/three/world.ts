import * as THREE from "three";

/**
 * Uniforms shared by every shader in the world. SceneController writes to
 * these once per frame, so the whole scene reacts from one source of truth.
 */
export const shared = {
  uTime: new THREE.Uniform(0),
  uChaos: new THREE.Uniform(0),
  uOrder: new THREE.Uniform(0),
  uNetworkScale: new THREE.Uniform(1),
  uNetworkOpacity: new THREE.Uniform(1),
  uRings: new THREE.Uniform(0),
  uPixelRatio: new THREE.Uniform(1),
  uAccent: new THREE.Uniform(new THREE.Color("#d9a441")),
  uGlow: new THREE.Uniform(new THREE.Color("#a4471f")),
  uCore: new THREE.Uniform(new THREE.Color("#f6e7c4")),
  uShape: new THREE.Uniform(0),
  uShapeVisible: new THREE.Uniform(0),
  uBurst: new THREE.Uniform(0),
};

export const palette = {
  accent: "#d9a441",
  glow: "#a4471f",
  core: "#f6e7c4",
  ink: "#0a0b09",
};

/** Deterministic RNG so the world is identical on every load and resize. */
export function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const smoothstep = (t: number) => t * t * (3 - 2 * t);
