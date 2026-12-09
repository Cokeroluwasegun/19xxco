"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import { useScrollStore } from "@/store/scroll";

import { mulberry32, shared } from "./world";

const COUNT = 650;

/** A single particle burst that fires when the proof chapter is reached. */
export function ProofBurst() {
  const started = useRef(false);
  const startedAt = useRef(0);

  const { geometry, material } = useMemo(() => {
    const rng = mulberry32(77);
    const positions = new Float32Array(COUNT * 3);
    const dirs = new Float32Array(COUNT * 3);
    const phases = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i += 1) {
      const dir = new THREE.Vector3(
        rng() * 2 - 1,
        rng() * 2 - 1,
        rng() * 2 - 1,
      )
        .normalize()
        .multiplyScalar(0.8 + rng() * 1.4);
      dirs.set([dir.x, dir.y, dir.z], i * 3);
      phases[i] = rng();
      positions.set([0, 0, 0], i * 3);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    geometry.setAttribute("aDir", new THREE.BufferAttribute(dirs, 3));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const material = new THREE.ShaderMaterial({
      uniforms: shared,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute vec3 aDir;
        attribute float aPhase;

        uniform float uBurst;
        uniform float uTime;
        uniform float uPixelRatio;

        varying float vAlpha;
        varying float vTone;

        void main() {
          float e = 1.0 - pow(1.0 - uBurst, 3.0);
          vec3 p = aDir * (0.1 + e * (5.0 + aPhase * 4.0));
          p.y += sin(uTime * 0.8 + aPhase * 6.283) * 0.12;

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (0.6 + aPhase * 1.2) * uPixelRatio * (190.0 / max(0.6, -mv.z));

          vAlpha = smoothstep(0.0, 0.08, uBurst) * (1.0 - uBurst);
          vTone = aPhase;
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
          gl_FragColor = vec4(colour, core * 0.8 * vAlpha);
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

  useFrame((state) => {
    const { index } = useScrollStore.getState();

    if (index === 5) {
      if (!started.current) {
        started.current = true;
        startedAt.current = state.clock.elapsedTime;
      }
      const elapsed = state.clock.elapsedTime - startedAt.current;
      shared.uBurst.value = Math.min(1, elapsed / 1.7);
    } else {
      started.current = false;
      shared.uBurst.value = 0;
    }
  });

  return (
    <points geometry={geometry} material={material} frustumCulled={false} />
  );
}
