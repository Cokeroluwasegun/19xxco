"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMedia";

const feed = [
  {
    label: "New order",
    value: "Party tray for 20",
    meta: "WhatsApp · just now",
  },
  {
    label: "Payment",
    value: "₦85,000 confirmed",
    meta: "Card · 8s later",
  },
  {
    label: "Follow-up",
    value: "Receipt + delivery sent",
    meta: "Automatic",
  },
] as const;

/**
 * Right-hand hero panel: a looping film of a team at work, with a small
 * sample-activity readout over it. The clip loads only on large screens after
 * first paint; everywhere else (and for reduced motion) the poster stays.
 */
export function HeroMotion() {
  const reduced = usePrefersReducedMotion();
  const large = useMediaQuery("(min-width: 1280px)");
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const onScreen = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(
      () => setIndex((current) => (current + 1) % feed.length),
      3800,
    );
    return () => window.clearInterval(id);
  }, [reduced]);

  useEffect(() => {
    if (!large || reduced) return;

    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (connection?.saveData) return;

    const node = video.current;
    if (!node) return;

    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      node.src = "/assets/video/work-in-motion.mp4";
      node.load();
      if (onScreen.current) void node.play().catch(() => {});
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof idleWindow.requestIdleCallback === "function") {
      const id = idleWindow.requestIdleCallback(start, { timeout: 2200 });
      return () => {
        cancelled = true;
        idleWindow.cancelIdleCallback?.(id);
        node.pause();
      };
    }

    const timer = window.setTimeout(start, 1400);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      node.pause();
    };
  }, [large, reduced]);

  // Pause decoding while the panel is offscreen; resume on the way back up.
  useEffect(() => {
    const node = frame.current;
    if (!node || !large || reduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen.current = entry.isIntersecting;
        const player = video.current;
        if (!player || !player.getAttribute("src")) return;
        if (entry.isIntersecting) void player.play().catch(() => {});
        else player.pause();
      },
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [large, reduced]);

  const item = feed[index];

  return (
    <figure
      ref={frame}
      className="relative mx-auto w-full max-w-[440px] lg:mx-0 lg:max-w-none"
    >
      <div className="relative overflow-hidden rounded-[3px] border border-line bg-surface">
        <div className="relative aspect-[16/11] lg:aspect-[4/4.55]">
          <Image
            src="/assets/video/work-in-motion-poster.jpg"
            alt=""
            aria-hidden="true"
            fill
            sizes="(min-width: 1280px) 460px, (min-width: 640px) 440px, 92vw"
            className="object-cover object-[50%_42%] saturate-[0.7] contrast-[1.05]"
          />
          <video
            ref={video}
            muted
            loop
            playsInline
            preload="none"
            tabIndex={-1}
            aria-hidden="true"
            onPlaying={() => setPlaying(true)}
            className={`absolute inset-0 h-full w-full object-cover object-[50%_42%] saturate-[0.7] contrast-[1.05] transition-opacity duration-1000 ${
              playing ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Tonal wash so the panel sits inside the page instead of on it. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,11,9,0.55)_0%,rgba(10,11,9,0.02)_34%,rgba(10,11,9,0.18)_58%,rgba(10,11,9,0.92)_100%)]"
          />

          <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-4 sm:p-5">
            <span className="inline-flex items-center gap-2 whitespace-nowrap border border-white/15 bg-background/55 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-foreground/80 backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent/70 [animation-duration:2.6s]" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              The work, in motion
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-foreground/55">
              Fig. 01
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <div
              key={item.label}
              className="border border-white/[0.12] bg-background/72 p-3.5 backdrop-blur-md motion-safe:animate-[heroFeedIn_0.6s_var(--ease-out-expo)_both] sm:p-4"
            >
              <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.18em]">
                <span className="flex items-center gap-2 text-accent">
                  <span className="h-px w-4 bg-accent/70" />
                  {item.label}
                </span>
                <span className="text-foreground/50">Sample</span>
              </div>
              <p className="mt-1.5 font-display text-[15px] leading-tight tracking-[-0.01em] text-foreground sm:text-base">
                {item.value}
              </p>
              <p className="mt-1 text-[11px] text-foreground/55">{item.meta}</p>
            </div>

            <a
              href="https://www.pexels.com/video/people-brainstorming-at-the-office-9464653/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 block text-right font-mono text-[9px] uppercase tracking-[0.12em] text-foreground/55 transition-colors hover:text-foreground/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              Footage: Mikhail Nilov / Pexels
            </a>
          </div>
        </div>
      </div>

      <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.14em] text-foreground/50">
        <span>Illustrative footage</span>
        <span>A team at work</span>
      </figcaption>
    </figure>
  );
}
