"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Degrees of perspective tilt while off-screen. 0 disables the 3D lift. */
  depth?: number;
  once?: boolean;
};

/**
 * Fade + rise on enter. When `depth` is set the block also tips out of a
 * perspective plane, so scrolling reads as movement in space rather than a
 * flat fade. Modern browsers upgrade this to a scroll-linked animation (see
 * globals.css); everywhere else the observer below is the fallback.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  depth = 8,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "in">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("in");
      return;
    }

    if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
      setState("in");
      return;
    }

    setState("hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState("in");
            if (once) observer.disconnect();
          } else if (!once) {
            setState("hidden");
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      className={`reveal ${depth > 0 ? "reveal-3d" : ""} ${
        state === "hidden" ? "" : "is-in"
      } ${className ?? ""}`}
      style={
        {
          transitionDelay: `${delay}s`,
          "--reveal-y": `${y}px`,
          "--reveal-rx": `${depth}deg`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
