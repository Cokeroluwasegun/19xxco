"use client";

import { useEffect, useRef } from "react";

import { useScrollStore } from "@/store/scroll";

/** Top progress bar plus a vertical rail that tracks the journey. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return useScrollStore.subscribe((state) => {
      if (bar.current) {
        bar.current.style.transform = `scaleX(${state.progress})`;
      }
      if (marker.current) {
        marker.current.style.top = `${state.progress * 100}%`;
      }
      // Keep the rail off the full-screen hero, where it reads as a stray mark.
      if (rail.current) {
        rail.current.style.opacity = state.progress > 0.06 ? "1" : "0";
      }
    });
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[85] h-px bg-white/[0.06]"
      >
        <div
          ref={bar}
          className="h-full origin-left bg-accent"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <div
        ref={rail}
        aria-hidden="true"
        className="pointer-events-none fixed right-6 top-1/2 z-40 hidden h-32 w-px -translate-y-1/2 bg-white/10 opacity-0 transition-opacity duration-300 lg:block"
      >
        <div
          ref={marker}
          className="absolute left-1/2 top-0 h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 bg-accent transition-[top] duration-150 ease-out"
        />
      </div>
    </>
  );
}
