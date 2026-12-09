"use client";

import { useEffect, useRef } from "react";

import { useScrollStore } from "@/store/scroll";

/**
 * The static world: a soft gradient field that sits under everything. With the
 * PENDULUM hero owning its own WebGL canvas, this is the only backdrop the page
 * needs — no second context, no scene running behind opaque sections.
 */
export function StaticWorld() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-background"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 42%, rgba(232,163,61,0.15) 0%, rgba(232,163,61,0.045) 40%, rgba(10,10,8,0) 68%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 88% 10%, rgba(194,96,58,0.085) 0%, rgba(194,96,58,0) 70%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 45% at 4% 94%, rgba(141,154,118,0.085) 0%, rgba(141,154,118,0) 72%)",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#0a0b09_88%)]" />
    </div>
  );
}

/**
 * Keeps the world as a hero texture rather than a permanent backdrop. Once the
 * first chapter is behind you, the field dims so type and photography lead.
 */
function WorldScrim() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return useScrollStore.subscribe((state) => {
      const node = ref.current;
      if (!node) return;
      const ramp = Math.min(1, Math.max(0, (state.progress - 0.03) / 0.1));
      node.style.opacity = String(ramp * 0.78);
    });
  }, []);

  return (
    <div
      ref={ref}
      className="absolute inset-0 bg-background transition-opacity duration-300"
      style={{ opacity: 0 }}
    />
  );
}

/**
 * The backdrop behind every route. The homepage hero is a self-contained
 * pendulum scene, so no persistent WebGL world is mounted here: one canvas is
 * enough, and everything outside the hero is editorial paper.
 */
export function SceneCanvas() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <StaticWorld />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,11,9,0.55),transparent_20%,transparent_68%,rgba(10,11,9,0.92))]" />
      <WorldScrim />
    </div>
  );
}
