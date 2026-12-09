"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

import { usePrefersReducedMotion, useIsTouch } from "@/hooks/useMedia";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

/**
 * Subtle magnetic pull toward the pointer. Desktop only, and never under
 * reduced motion. Transform is written straight to the node — no re-renders.
 */
export function Magnetic({ children, className, strength = 0.22 }: MagneticProps) {
  const wrap = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();
  const touch = useIsTouch();

  const disabled = reduced || touch;

  const onPointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (disabled || !wrap.current || !inner.current) return;
    const rect = wrap.current.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength * 1.4;
    inner.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const onPointerLeave = () => {
    if (!inner.current) return;
    inner.current.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <span
      ref={wrap}
      className={`inline-block ${className ?? ""}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <span
        ref={inner}
        className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
      >
        {children}
      </span>
    </span>
  );
}
