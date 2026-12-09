"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import * as THREE from "three";

import { useScrollStore } from "@/store/scroll";

import { mulberry32, shared, smoothstep } from "./world";

const COUNT = 900;

/**
 * Five shapes, one buffer: point → line → plane → cube → cluster.
 * The stage is driven by the process section's own scroll progress, and the
 * shader blends adjacent shapes so the morph is continuous in both directions.
 */
export function ProcessMorph() {
  const { geometry, material } = useMemo(() => {
    const rng = mulberry32(41);
    const shapes: Float32Array[] = [
      new Float32Array(COUNT * 3),
      new Float32Array(COUNT * 3),
      new Float32Array(COUNT * 3),
      new Float32Array(COUNT * 3),
      new Float32Array(COUNT * 3),
    ];

    for (let i = 0; i < COUNT; i += 1) {
      const o = i * 3;

      // 0 — a single dense point
      const a = rng() * Math.PI * 2;
      const b = Math.acos(rng() * 2 - 1);
      const r = 0.1 + rng() * 0.12;
      shapes[0].set(
        [
          Math.sin(b) * Math.cos(a) * r,
          Math.cos(b) * r,
          Math.sin(b) * Math.sin(a) * r,
        ],
        o,
      );

      // 1 — a line
      shapes[1].set(
        [(rng() - 0.5) * 3.6, (rng() - 0.5) * 0.05, (rng() - 0.5) * 0.05],
        o,
      );

      // 2 — a plane
      const gx = Math.floor(i % 30) / 29 - 0.5;
      const gy = Math.floor(i / 30) / 29 - 0.5;
      shapes[2].set([gx * 3.2, gy * 3.2, (rng() - 0.5) * 0.05], o);

      // 3 — a cube shell
      const face = Math.floor(rng() * 6);
      const u = rng() - 0.5;
      const v = rng() - 0.5;
      const s = 1.6;
      const cube = [
        [s, u * 2 * s, v * 2 * s],
        [-s, u * 2 * s, v * 2 * s],
        [u * 2 * s, s, v * 2 * s],
        [u * 2 * s, -s, v * 2 * s],
        [u * 2 * s, v * 2 * s, s],
        [u * 2 * s, v * 2 * s, -s],
      ][face];
      shapes[3].set(cube, o);

      // 4 — a cluster of spheres
      const cluster = i % 5;
      const angle = (cluster / 5) * Math.PI * 2;
      const cx = Math.cos(angle) * 1.15;
      const cy = Math.sin(angle) * 1.15;
      const rr = 0.45;
      const aa = rng() * Math.PI * 2;
      const bb = Math.acos(rng() * 2 - 1);
      shapes[4].set(
        [
          cx + Math.sin(bb) * Math.cos(aa) * rr,
          cy + Math.cos(bb) * rr,
          Math.sin(bb) * Math.sin(aa) * rr,
        ],
        o,
      );
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(shapes[0].slice(), 3),
    );
    shapes.forEach((shape, i) => {
      geometry.setAttribute(`aP${i}`, new THREE.BufferAttribute(shape, 3));
    });

    const material = new THREE.ShaderMaterial({
      uniforms: shared,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute vec3 aP0;
        attribute vec3 aP1;
        attribute vec3 aP2;
        attribute vec3 aP3;
        attribute vec3 aP4;

        uniform float uShape;
        uniform float uShapeVisible;
        uniform float uTime;
        uniform float uPixelRatio;

        varying float vAlpha;
        varying float vTone;

        void main() {
          float s = clamp(uShape, 0.0, 4.0);
          vec3 p = aP0;
          p = mix(p, aP1, clamp(s, 0.0, 1.0));
          p = mix(p, aP2, clamp(s - 1.0, 0.0, 1.0));
          p = mix(p, aP3, clamp(s - 2.0, 0.0, 1.0));
          p = mix(p, aP4, clamp(s - 3.0, 0.0, 1.0));

          float a = uTime * 0.1;
          mat2 rot = mat2(cos(a), -sin(a), sin(a), cos(a));
          p.xy = rot * p.xy;

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (1.0 + fract(aP0.x * 7.0) * 1.0) * uPixelRatio * (36.0 / max(0.6, -mv.z));

          vAlpha = uShapeVisible;
          vTone = fract(aP0.y * 5.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uAccent;
        uniform vec3 uGlow;
        varying float vAlpha;
        varying float vTone;

        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          if (d > 0.5) discard;
          float core = smoothstep(0.5, 0.0, d);
          vec3 colour = mix(uAccent, uGlow, vTone);
          gl_FragColor = vec4(colour, core * 0.5 * vAlpha);
        }
      `,
    });

    return { geometry, material };
  }, []);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 1 / 20);
    const { processStage, index } = useScrollStore.getState();
    const p = index === 4 ? Math.min(1, processStage / 4) : index > 4 ? 1 : 0;

    // Reach the fifth shape well before the chapter ends, then dissolve so the
    // proof chapter opens on a clean field.
    const target = index === 4 ? Math.min(4, p * 4.8) : index > 4 ? 4 : 0;
    const fadeIn = smoothstep(Math.min(1, p / 0.06));
    const fadeOut = 1 - smoothstep(Math.min(1, Math.max(0, (p - 0.9) / 0.1)));
    const visible = index === 4 ? fadeIn * fadeOut : 0;

    shared.uShape.value += (target - shared.uShape.value) * (1 - Math.exp(-4 * dt));
    shared.uShapeVisible.value +=
      (visible - shared.uShapeVisible.value) * (1 - Math.exp(-5 * dt));
  });

  return (
    <group position={[1.35, 1.85, 0]} scale={0.55}>
      <points geometry={geometry} material={material} frustumCulled={false} />
    </group>
  );
}
