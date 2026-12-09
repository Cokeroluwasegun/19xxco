"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import { shared } from "./world";

/**
 * Four portal rings for the services chapter. They live at the same depth as
 * the HTML cards so the cards read as windows cut into the world.
 */
export function PortalRings() {
  const group = useRef<THREE.Group>(null);

  const { geometry, material } = useMemo(() => {
    const geometry = new THREE.TorusGeometry(1.02, 0.012, 8, 96);
    const material = new THREE.ShaderMaterial({
      uniforms: shared,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uAccent;
        uniform vec3 uGlow;
        uniform float uRings;
        varying vec2 vUv;

        void main() {
          float edge = smoothstep(0.0, 0.35, uRings);
          float shimmer = 0.75 + 0.25 * sin(vUv.x * 6.283);
          vec3 colour = mix(uAccent, uGlow, vUv.x);
          gl_FragColor = vec4(colour * 1.2, edge * shimmer * 0.4);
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

  useFrame(() => {
    if (!group.current) return;
    const rings = shared.uRings.value;
    group.current.visible = rings > 0.01;
    group.current.children.forEach((child, i) => {
      const target = rings * 1.75 * (i % 2 === 0 ? 1 : 0.9);
      child.scale.setScalar(Math.max(0.001, target));
      child.rotation.z = shared.uTime.value * 0.06 * (i % 2 === 0 ? 1 : -1);
    });
  });

  return (
    <group ref={group} position={[0, -2.15, -6]} rotation={[0.04, 0, 0]}>
      {[-6.4, -2.15, 2.15, 6.4].map((x) => (
        <mesh
          key={x}
          geometry={geometry}
          material={material}
          position={[x, 0, 0]}
        />
      ))}
    </group>
  );
}
