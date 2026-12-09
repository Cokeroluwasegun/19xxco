"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";

import { usePrefersReducedMotion } from "@/hooks/useMedia";
import { sectionIds } from "@/lib/scene";
import { useScrollStore } from "@/store/scroll";

type ScrollToTarget = string | number | HTMLElement;

type SmoothScrollContextValue = {
  scrollTo: (target: ScrollToTarget, options?: { offset?: number }) => void;
  lock: () => void;
  unlock: () => void;
  isReady: () => boolean;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

const smoothstep = (t: number) => t * t * (3 - 2 * t);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const lockedRef = useRef(false);

  // Lenis is smoothness, not structure: load it once the page is idle so it
  // never competes with hydration. Native scrolling is the fallback.
  useEffect(() => {
    if (reduced) return;

    let cancelled = false;
    let lenis: Lenis | null = null;
    let raf = 0;

    const start = async () => {
      if (cancelled) return;
      const { default: LenisClass } = await import("lenis");
      if (cancelled) return;

      lenis = new LenisClass({
        lerp: 0.09,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      if (lockedRef.current) lenis.stop();

      const loop = (time: number) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };

    let idleId = 0;
    let idleKind: "idle" | "timeout" = "idle";
    const timer = window.setTimeout(() => {
      if (typeof window.requestIdleCallback === "function") {
        idleKind = "idle";
        idleId = window.requestIdleCallback(start, { timeout: 2200 });
      } else {
        idleKind = "timeout";
        idleId = window.setTimeout(start, 600);
      }
    }, 200);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (idleKind === "idle") {
        window.cancelIdleCallback?.(idleId);
      } else {
        window.clearTimeout(idleId);
      }
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  // World scroll: one anchor per scene section, published on a rAF-throttled
  // native scroll listener. No ScrollTrigger needed above the fold.
  useEffect(() => {
    let anchors: number[] = [];

    const measure = () => {
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>("[data-scene-section]"),
      );
      anchors = nodes.map((node) => {
        const rect = node.getBoundingClientRect();
        return rect.top + window.scrollY + rect.height / 2 - window.innerHeight / 2;
      });
      for (let i = 1; i < anchors.length; i += 1) {
        if (anchors[i] < anchors[i - 1]) anchors[i] = anchors[i - 1];
      }
    };

    const publish = () => {
      if (!anchors.length) return;
      const y = window.scrollY;
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.min(1, Math.max(0, y / max));

      let index = 0;
      while (index < anchors.length - 1 && y > anchors[index + 1]) index += 1;

      const from = anchors[index];
      const to = anchors[index + 1] ?? from;
      const raw = to > from ? (y - from) / (to - from) : 1;
      const t = smoothstep(Math.min(1, Math.max(0, raw)));

      useScrollStore
        .getState()
        .setWorld(progress, index, t, sectionIds[index] ?? "hero");
    };

    let queued = false;
    let raf = 0;
    const schedule = () => {
      if (queued) return;
      queued = true;
      raf = requestAnimationFrame(() => {
        queued = false;
        publish();
      });
    };

    measure();
    publish();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    document.fonts?.ready.then(() => {
      measure();
      publish();
    });

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            measure();
            publish();
          })
        : null;
    observer?.observe(document.body);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
    };
  }, []);

  // Reset scroll on route change (but not for intentional hash links).
  useEffect(() => {
    if (window.location.hash) return;
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  const scrollTo = useCallback(
    (target: ScrollToTarget, options?: { offset?: number }) => {
      const offset = options?.offset ?? -72;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset, duration: 1.15 });
        return;
      }
      if (typeof target === "number") {
        window.scrollTo({ top: target + offset, behavior: "smooth" });
        return;
      }
      const element =
        typeof target === "string" ? document.querySelector(target) : target;
      element?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [],
  );

  const lock = useCallback(() => {
    lockedRef.current = true;
    lenisRef.current?.stop();
    document.documentElement.classList.add("lenis-stopped");
    document.body.style.overflow = "hidden";
  }, []);

  const unlock = useCallback(() => {
    if (!lockedRef.current) return;
    lockedRef.current = false;
    lenisRef.current?.start();
    document.documentElement.classList.remove("lenis-stopped");
    document.body.style.overflow = "";
  }, []);

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      scrollTo,
      lock,
      unlock,
      isReady: () => lenisRef.current !== null,
    }),
    [scrollTo, lock, unlock],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error("useSmoothScroll must be used inside SmoothScrollProvider");
  }
  return ctx;
}
