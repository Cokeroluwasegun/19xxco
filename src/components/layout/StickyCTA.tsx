"use client";

import { useEffect, useRef } from "react";

import { site } from "@/lib/brand";
import { track } from "@/lib/analytics";
import { useScrollStore } from "@/store/scroll";

/** Appears once the hero is behind you; stays out of the way near the footer. */
export function StickyCTA() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return useScrollStore.subscribe((state) => {
      const show = state.progress > 0.06 && state.progress < 0.8;
      const node = wrap.current;
      if (!node) return;
      node.style.opacity = show ? "1" : "0";
      node.style.transform = show ? "translateY(0)" : "translateY(14px)";
      node.style.pointerEvents = show ? "auto" : "none";
      // Hidden controls must not take keyboard focus.
      node.inert = !show;
    });
  }, []);

  return (
    <div
      ref={wrap}
      inert
      className="fixed bottom-5 right-5 z-[60] opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:bottom-7 sm:right-7"
      style={{ pointerEvents: "none" }}
    >
      <a
        href={site.bookingUrl}
        target={site.bookingExternal ? "_blank" : undefined}
        rel={site.bookingExternal ? "noopener noreferrer" : undefined}
        onClick={() => track("booking_click", { location: "sticky" })}
        data-cursor="hover"
        className="group flex items-center gap-2.5 rounded-[2px] border border-line bg-surface/95 px-4 py-3 text-[11.5px] font-semibold text-foreground shadow-[0_16px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-colors hover:border-accent/60 sm:px-5"
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inset-0 bg-accent" />
        </span>
        Book a free audit
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="h-3 w-3 text-foreground/50 transition-transform duration-500 group-hover:translate-x-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  );
}
