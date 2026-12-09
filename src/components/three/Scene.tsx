"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";

import { sceneStops } from "@/lib/scene";

import { PortalRings } from "./PortalRings";
import { ProcessMorph } from "./ProcessMorph";
import { ProofBurst } from "./ProofBurst";
import { SceneController } from "./SceneController";
import { WorkflowNetwork } from "./WorkflowNetwork";

/**
 * Small FPS watchdog: drops the pixel ratio when frames get expensive and
 * lifts it again when there is headroom. No dependency, no extra chunk.
 */
function AdaptiveDpr({ max }: { max: number }) {
  const setDpr = useThree((state) => state.setDpr);
  const frames = useRef(0);
  const elapsed = useRef(0);
  const current = useRef(max);

  useFrame((_, delta) => {
    frames.current += 1;
    elapsed.current += delta;
    if (elapsed.current < 2) return;

    const fps = frames.current / elapsed.current;
    frames.current = 0;
    elapsed.current = 0;

    let next = current.current;
    if (fps < 45 && current.current > 1) next = 1;
    else if (fps > 58 && current.current < max) next = max;

    if (next !== current.current) {
      current.current = next;
      setDpr(next);
    }
  });

  return null;
}

export default function Scene() {
  const [visible, setVisible] = useState(true);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    setMobile(window.matchMedia("(max-width: 768px)").matches);
  }, []);

  // Pause the render loop entirely when the tab is hidden.
  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const [stop] = sceneStops;
  const maxDpr = mobile ? 1.25 : 1.75;

  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, maxDpr]}
      frameloop={visible ? "always" : "never"}
      camera={{
        position: stop.camera,
        fov: stop.fov,
        near: 0.1,
        far: 80,
      }}
      gl={{
        antialias: !mobile,
        alpha: true,
        powerPreference: "high-performance",
      }}
    >
      <AdaptiveDpr max={maxDpr} />
      <SceneController />
      <WorkflowNetwork />
      <PortalRings />
      <ProcessMorph />
      <ProofBurst />
    </Canvas>
  );
}
