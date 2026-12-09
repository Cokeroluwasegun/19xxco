"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import { mulberry32, shared } from "./world";

/**
 * The hero object: a procedural workflow network.
 * One Points draw call + one LineSegments draw call. Every node carries its
 * chaos and ordered position, so the whole morph is a single uniform blend
 * on the GPU — perfectly reversible and cheap on mobile.
 */
export function WorkflowNetwork() {
  const group = useRef<THREE.Group>(null);
  const spin = useRef(0);

  const isMobile =
    typeof window !== "undefined" ? window.innerWidth < 768 : false;

  const { pointsGeo, pointsMat, linesGeo, linesMat } = useMemo(() => {
    const count = isMobile ? 46 : 96;
    const rng = mulberry32(19);
    const golden = Math.PI * (3 - Math.sqrt(5));

    const base: THREE.Vector3[] = [];
    const chaos: THREE.Vector3[] = [];
    const order: THREE.Vector3[] = [];
    const phase: number[] = [];
    const size: number[] = [];

    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const ring = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const radius = 2.1 + rng() * 0.9;

      const bx = Math.cos(theta) * ring * radius;
      const bz = Math.sin(theta) * ring * radius;
      const by = y * radius * 0.78;

      base.push(new THREE.Vector3(bx, by, bz));

      const dir = new THREE.Vector3(rng() * 2 - 1, rng() * 2 - 1, rng() * 2 - 1)
        .normalize()
        .multiplyScalar(2.4 + rng() * 4.6);
      chaos.push(dir.addScaledVector(new THREE.Vector3(bx, by, bz), 0.3));

      const angle = (i / count) * Math.PI * 2;
      const ringRadius = 2.5 + (i % 3) * 0.2 + rng() * 0.14;
      order.push(
        new THREE.Vector3(
          Math.cos(angle) * ringRadius,
          Math.sin(angle) * ringRadius * 0.86,
          (rng() - 0.5) * 0.8,
        ),
      );

      phase.push(rng());
      size.push(0.55 + rng() * 1.1);
    }

    const positions = new Float32Array(count * 3);
    const chaosDelta = new Float32Array(count * 3);
    const orderPos = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i += 1) {
      positions.set([base[i].x, base[i].y, base[i].z], i * 3);
      chaosDelta.set(
        [chaos[i].x - base[i].x, chaos[i].y - base[i].y, chaos[i].z - base[i].z],
        i * 3,
      );
      orderPos.set([order[i].x, order[i].y, order[i].z], i * 3);
      phases[i] = phase[i];
      sizes[i] = size[i];
    }

    // Connect each node to its two nearest neighbours.
    const seen = new Set<string>();
    const edges: [number, number][] = [];
    for (let i = 0; i < count; i += 1) {
      const nearest = base
        .map((p, j) => ({ j, d: p.distanceTo(base[i]) }))
        .filter((entry) => entry.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      for (const { j } of nearest) {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (seen.has(key)) continue;
        seen.add(key);
        edges.push([i, j]);
      }
    }

    const linePositions = new Float32Array(edges.length * 6);
    const lineChaos = new Float32Array(edges.length * 6);
    const lineOrder = new Float32Array(edges.length * 6);
    const lineFade = new Float32Array(edges.length * 2);

    edges.forEach(([a, b], e) => {
      const o = e * 6;
      linePositions.set([base[a].x, base[a].y, base[a].z], o);
      linePositions.set([base[b].x, base[b].y, base[b].z], o + 3);
      lineChaos.set(
        [chaos[a].x - base[a].x, chaos[a].y - base[a].y, chaos[a].z - base[a].z],
        o,
      );
      lineChaos.set(
        [chaos[b].x - base[b].x, chaos[b].y - base[b].y, chaos[b].z - base[b].z],
        o + 3,
      );
      lineOrder.set([order[a].x, order[a].y, order[a].z], o);
      lineOrder.set([order[b].x, order[b].y, order[b].z], o + 3);
      const fade = 0.1 + rng() * 0.12;
      lineFade[e * 2] = fade;
      lineFade[e * 2 + 1] = fade;
    });

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pointsGeo.setAttribute("aChaos", new THREE.BufferAttribute(chaosDelta, 3));
    pointsGeo.setAttribute("aOrder", new THREE.BufferAttribute(orderPos, 3));
    pointsGeo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    pointsGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const pointsMat = new THREE.ShaderMaterial({
      uniforms: shared,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute vec3 aChaos;
        attribute vec3 aOrder;
        attribute float aPhase;
        attribute float aSize;

        uniform float uTime;
        uniform float uChaos;
        uniform float uOrder;
        uniform float uNetworkScale;
        uniform float uNetworkOpacity;
        uniform float uPixelRatio;

        varying float vAlpha;
        varying float vTone;

        void main() {
          vec3 p = position + aChaos * uChaos;
          p = mix(p, aOrder, uOrder);

          float drift = 1.0 - uChaos * 0.85;
          p.x += sin(uTime * 0.32 + aPhase * 6.283) * 0.075 * drift;
          p.y += cos(uTime * 0.27 + aPhase * 6.283) * 0.075 * drift;

          vec4 mv = modelViewMatrix * vec4(p * uNetworkScale, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uPixelRatio * (250.0 / max(0.6, -mv.z));

          vAlpha = uNetworkOpacity * mix(0.7, 1.0, uOrder);
          vTone = aPhase;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uAccent;
        uniform vec3 uGlow;
        uniform vec3 uCore;

        varying float vAlpha;
        varying float vTone;

        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          if (d > 0.5) discard;

          float core = smoothstep(0.5, 0.0, d);
          float halo = pow(core, 3.2);

          // Most nodes are warm gold with a hot bone centre; a few lean
          // terracotta so the field is not one flat colour.
          vec3 colour = mix(uAccent, uCore, pow(core, 1.6) * 0.9);
          colour = mix(colour, uGlow * 1.3, step(0.84, vTone) * 0.5);

          float alpha = (halo * 0.9 + core * 0.18) * vAlpha;
          gl_FragColor = vec4(colour * (0.6 + halo * 1.5), alpha);
        }
      `,
    });

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3),
    );
    linesGeo.setAttribute("aChaos", new THREE.BufferAttribute(lineChaos, 3));
    linesGeo.setAttribute("aOrder", new THREE.BufferAttribute(lineOrder, 3));
    linesGeo.setAttribute("aFade", new THREE.BufferAttribute(lineFade, 1));

    const linesMat = new THREE.ShaderMaterial({
      uniforms: shared,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute vec3 aChaos;
        attribute vec3 aOrder;
        attribute float aFade;

        uniform float uChaos;
        uniform float uOrder;
        uniform float uNetworkScale;
        uniform float uNetworkOpacity;

        varying float vAlpha;

        void main() {
          vec3 p = position + aChaos * uChaos;
          p = mix(p, aOrder, uOrder);

          vAlpha = aFade * uNetworkOpacity * (1.0 - uChaos * 0.5);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p * uNetworkScale, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uAccent;
        uniform vec3 uCore;
        varying float vAlpha;

        void main() {
          gl_FragColor = vec4(mix(uAccent, uCore, 0.22), vAlpha);
        }
      `,
    });

    return { pointsGeo, pointsMat, linesGeo, linesMat };
  }, [isMobile]);

  useEffect(
    () => () => {
      pointsGeo.dispose();
      pointsMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
    },
    [pointsGeo, pointsMat, linesGeo, linesMat],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 20);
    if (!group.current) return;

    spin.current += dt * 0.05;
    const order = shared.uOrder.value;
    group.current.rotation.y = spin.current * (1 - order * 0.92);
    group.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.12) * 0.05 * (1 - order * 0.9);
  });

  return (
    <group ref={group}>
      <points geometry={pointsGeo} material={pointsMat} frustumCulled={false} />
      <lineSegments
        geometry={linesGeo}
        material={linesMat}
        frustumCulled={false}
      />
    </group>
  );
}
