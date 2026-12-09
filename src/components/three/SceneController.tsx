"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { damp } from "@/lib/motion";
import { sceneStops } from "@/lib/scene";
import { useScrollStore } from "@/store/scroll";

import { shared, smoothstep } from "./world";

const last = sceneStops.length - 1;

/**
 * Camera rig. Reads the scroll store directly (no React re-renders), blends
 * between the two nearest scene stops and damps toward the result so flicks
 * and reverse scrubs always feel continuous.
 */
export function SceneController() {
  const camera = useThree((state) => state.camera);
  const gl = useThree((state) => state.gl);

  const look = useRef(new THREE.Vector3(...sceneStops[0].target));
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredLook = useMemo(() => new THREE.Vector3(), []);
  const parallax = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 20);
    const { index, t } = useScrollStore.getState();
    const clamped = Math.min(index, last);
    const from = sceneStops[clamped];
    const to = sceneStops[Math.min(clamped + 1, last)];
    const mix = smoothstep(t);

    desiredPos.set(
      from.camera[0] + (to.camera[0] - from.camera[0]) * mix,
      from.camera[1] + (to.camera[1] - from.camera[1]) * mix,
      from.camera[2] + (to.camera[2] - from.camera[2]) * mix,
    );
    desiredLook.set(
      from.target[0] + (to.target[0] - from.target[0]) * mix,
      from.target[1] + (to.target[1] - from.target[1]) * mix,
      from.target[2] + (to.target[2] - from.target[2]) * mix,
    );

    // Mouse parallax — strongest in the hero, gone once we travel inward.
    const heroWeight = clamped === 0 ? 1 - t : 0;
    parallax.current.x = damp(parallax.current.x, state.pointer.x * 0.5, 2.4, dt);
    parallax.current.y = damp(parallax.current.y, state.pointer.y * 0.3, 2.4, dt);
    desiredPos.x += parallax.current.x * heroWeight;
    desiredPos.y += parallax.current.y * heroWeight;

    const posLambda = 4.2;
    camera.position.x = damp(camera.position.x, desiredPos.x, posLambda, dt);
    camera.position.y = damp(camera.position.y, desiredPos.y, posLambda, dt);
    camera.position.z = damp(camera.position.z, desiredPos.z, posLambda, dt);

    look.current.x = damp(look.current.x, desiredLook.x, posLambda, dt);
    look.current.y = damp(look.current.y, desiredLook.y, posLambda, dt);
    look.current.z = damp(look.current.z, desiredLook.z, posLambda, dt);
    camera.lookAt(look.current);

    const fov = from.fov + (to.fov - from.fov) * mix;
    const perspective = camera as THREE.PerspectiveCamera;
    if (Math.abs(perspective.fov - fov) > 0.01) {
      perspective.fov = damp(perspective.fov, fov, 4, dt);
      perspective.updateProjectionMatrix();
    }

    // Network state
    const chaos = from.network.chaos + (to.network.chaos - from.network.chaos) * mix;
    const order = from.network.order + (to.network.order - from.network.order) * mix;
    const scale = from.network.scale + (to.network.scale - from.network.scale) * mix;
    const opacity =
      from.network.opacity + (to.network.opacity - from.network.opacity) * mix;
    const rings = from.rings + (to.rings - from.rings) * mix;

    shared.uTime.value = state.clock.elapsedTime;
    shared.uChaos.value = damp(shared.uChaos.value, chaos, 3, dt);
    shared.uOrder.value = damp(shared.uOrder.value, order, 3, dt);
    shared.uNetworkScale.value = damp(shared.uNetworkScale.value, scale, 3, dt);
    shared.uNetworkOpacity.value = damp(
      shared.uNetworkOpacity.value,
      opacity,
      3,
      dt,
    );
    shared.uRings.value = damp(shared.uRings.value, rings, 3, dt);
    shared.uPixelRatio.value = gl.getPixelRatio();
  });

  return null;
}
