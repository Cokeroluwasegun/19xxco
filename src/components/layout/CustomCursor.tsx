"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Desktop-only cursor: a precise dot plus a lagging ring that grows over
 * anything interactive. Never mounted on touch, disabled for reduced motion.
 */
export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.documentElement.dataset.customCursor = "true";

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let ringX = x;
    let ringY = y;
    let active = false;
    let visible = false;
    let raf = 0;

    const onMove = (event: PointerEvent) => {
      visible = true;
      x = event.clientX;
      y = event.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      active = Boolean(
        target?.closest(
          'a, button, [data-cursor="hover"], input, textarea, select, label',
        ),
      );
    };

    const loop = () => {
      ringX += (x - ringX) * 0.16;
      ringY += (y - ringY) * 0.16;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${active ? 1.9 : 1})`;
        ring.current.style.opacity = visible ? (active ? "1" : "0.5") : "0";
        if (dot.current) dot.current.style.opacity = visible ? "1" : "0";
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      cancelAnimationFrame(raf);
      delete document.documentElement.dataset.customCursor;
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[250]">
      <div
        ref={ring}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border border-white/40 opacity-0 transition-opacity duration-300"
      />
      <div
        ref={dot}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-glow opacity-0"
      />
    </div>
  );
}
