/**
 * The camera track for the single continuous 3D world.
 * One stop per page section; SceneController blends stop[i] → stop[i+1]
 * using the section's own scroll progress (0–1).
 */

export type Vec3 = [number, number, number];

export type SceneStop = {
  id: string;
  camera: Vec3;
  target: Vec3;
  fov: number;
  /** Network state at this stop. */
  network: { chaos: number; order: number; scale: number; opacity: number };
  /** Rings for the services chapter. */
  rings: number;
  /** Which process shape (0–4) the morph is centred on. */
  shape: number;
  /** Particle burst intensity (proof chapter). */
  burst: number;
};

export const sceneStops: SceneStop[] = [
  {
    id: "hero",
    camera: [0, 0.55, 9.6],
    target: [0, 0, 0],
    fov: 38,
    network: { chaos: 0, order: 0, scale: 1, opacity: 1 },
    rings: 0,
    shape: 0,
    burst: 0,
  },
  {
    id: "problem",
    camera: [0.5, 0.25, 3.1],
    target: [0, 0, 0],
    fov: 48,
    network: { chaos: 1, order: 0.15, scale: 1.15, opacity: 1 },
    rings: 0,
    shape: 0,
    burst: 0,
  },
  {
    id: "services",
    camera: [0, 0.4, 11.5],
    target: [0, 0, -2.4],
    fov: 42,
    network: { chaos: 0, order: 1, scale: 1.35, opacity: 0.3 },
    rings: 1,
    shape: 0,
    burst: 0,
  },
  {
    id: "build",
    camera: [1.4, 0.5, 8.4],
    target: [0.1, 0, 0],
    fov: 40,
    network: { chaos: 0, order: 1, scale: 1.2, opacity: 0.35 },
    rings: 0,
    shape: 0,
    burst: 0,
  },
  {
    id: "process",
    camera: [-2.1, 0.45, 9.6],
    target: [0, 0, 0],
    fov: 44,
    network: { chaos: 0, order: 1, scale: 0.9, opacity: 0.08 },
    rings: 0,
    shape: 0,
    burst: 0,
  },
  {
    id: "proof",
    camera: [0, 0.2, 12.8],
    target: [0, 0, 0],
    fov: 40,
    network: { chaos: 0, order: 1, scale: 1.1, opacity: 0.35 },
    rings: 0,
    shape: 4,
    burst: 1,
  },
  {
    id: "faq",
    camera: [-1.4, 0.7, 14.2],
    target: [0, 0, 0],
    fov: 42,
    network: { chaos: 0, order: 1, scale: 1.25, opacity: 0.28 },
    rings: 0,
    shape: 4,
    burst: 0,
  },
  {
    id: "cta",
    camera: [0, 1.1, 17],
    target: [0, 0.2, 0],
    fov: 38,
    network: { chaos: 0, order: 1, scale: 1.35, opacity: 0.9 },
    rings: 0,
    shape: 4,
    burst: 0,
  },
  {
    id: "footer",
    camera: [0, 2.1, 20],
    target: [0, 0.4, 0],
    fov: 38,
    network: { chaos: 0, order: 1, scale: 1.5, opacity: 0.4 },
    rings: 0,
    shape: 4,
    burst: 0,
  },
];

/** Section ids in the same order as the stops above. */
export const sectionIds = sceneStops.map((stop) => stop.id);
