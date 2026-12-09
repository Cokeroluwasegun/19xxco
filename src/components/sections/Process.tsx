"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { usePrefersReducedMotion } from "@/hooks/useMedia";
import { processSteps } from "@/lib/content";
import { useScrollStore } from "@/store/scroll";

export function Process() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);

  /**
   * GSAP + ScrollTrigger are heavy and only matter once this chapter is near
   * the viewport, so the library is fetched on approach rather than on load.
   */
  useEffect(() => {
    if (reduced) return;
    const node = wrap.current;
    if (!node) return;

    let cancelled = false;
    let started = false;
    let cleanup: (() => void) | undefined;

    const init = async () => {
      if (started || cancelled) return;
      started = true;

      const { gsap, ScrollTrigger } = await import("@/lib/gsap");
      if (cancelled) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const trackEl = track.current;
        if (!trackEl || !wrap.current) return;

        const tween = gsap.to(trackEl, {
          x: () => -(trackEl.scrollWidth - window.innerWidth + 64),
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              useScrollStore.getState().setProcessStage(self.progress * 4);
              if (bar.current) {
                bar.current.style.transform = `scaleX(${self.progress})`;
              }
              const next = Math.min(4, Math.round(self.progress * 4));
              setActive((current) => (current === next ? current : next));
            },
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(trackEl, { x: 0 });
        };
      });

      mm.add("(max-width: 1023px)", () => {
        if (!wrap.current) return;
        const trigger = ScrollTrigger.create({
          trigger: wrap.current,
          start: "top 75%",
          end: "bottom 65%",
          onUpdate: (self) => {
            useScrollStore.getState().setProcessStage(self.progress * 4);
          },
        });
        return () => trigger.kill();
      });

      cleanup = () => mm.revert();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void init();
        }
      },
      { rootMargin: "900px 0px" },
    );
    observer.observe(node);

    return () => {
      cancelled = true;
      observer.disconnect();
      cleanup?.();
    };
  }, [reduced]);

  return (
    <section
      id="process"
      data-scene-section
      aria-labelledby="process-title"
      className="relative"
    >
      <div ref={wrap} className={reduced ? "relative" : "relative lg:h-[340vh]"}>
        <div
          className={
            reduced
              ? "py-24"
              : "py-24 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-clip lg:py-0"
          }
        >
          <div className="container-page">
            <div className="flex items-end justify-between gap-8">
              <div>
                <SectionLabel>Process</SectionLabel>
                <Reveal>
                  <h2 id="process-title" className="h2 mt-6">
                    Five steps.
                    <br />
                    <span className="text-muted">No surprises.</span>
                  </h2>
                </Reveal>
              </div>

              <div className="hidden text-right lg:block">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                  Step
                </p>
                <p className="mt-1 font-display text-3xl tracking-tight">
                  {String(active + 1).padStart(2, "0")}
                  <span className="text-base text-faint"> / 05</span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 lg:mt-16">
            <div
              ref={track}
              className={`flex flex-col gap-3 px-5 sm:px-8 ${
                reduced
                  ? "container-page"
                  : "lg:w-max lg:flex-row lg:gap-5 lg:px-[max(2rem,calc((100vw-1280px)/2))] lg:will-change-transform"
              }`}
            >
              {processSteps.map((step, index) => {
                const isActive = index === active;
                return (
                  <article
                    key={step.name}
                    className={`group relative overflow-hidden border p-6 transition-colors duration-500 sm:p-8 ${reduced ? "" : "lg:w-[400px] lg:shrink-0"} ${
                      isActive
                        ? "border-accent/60 bg-raised"
                        : "border-line bg-surface/85"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      data-index={step.index}
                      className="pointer-events-none absolute -right-1 -top-5 font-display text-[6.5rem] leading-none tracking-tighter text-white/[0.045] after:content-[attr(data-index)]"
                    />

                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-[10px] tracking-[0.2em] ${
                          isActive ? "text-glow" : "text-faint"
                        }`}
                      >
                        {step.index}
                      </span>
                      <span
                        className={`h-px flex-1 transition-colors duration-500 ${
                          isActive ? "bg-accent/50" : "bg-white/10"
                        }`}
                      />
                    </div>

                    <h3 className="mt-8 font-display text-[2rem] tracking-[-0.04em]">
                      {step.name}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-foreground/75">
                      {step.line}
                    </p>
                    <p className="mt-5 border-t border-white/[0.06] pt-5 text-[12.5px] leading-relaxed text-muted">
                      {step.detail}
                    </p>
                  </article>
                );
              })}

              {!reduced ? (
                <aside className="relative hidden w-[320px] shrink-0 overflow-hidden border border-line lg:block">
                  <Image
                    src="/assets/images/lagos-team-meeting.jpg"
                    alt="A team in a meeting at a Lagos office"
                    width={1600}
                    height={1067}
                    sizes="320px"
                    className="scroll-plate h-full w-full object-cover object-[50%_45%] saturate-[0.62] contrast-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,11,9,0.92),rgba(10,11,9,0.08)_55%,transparent)]" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                      In the room
                    </p>
                    <p className="mt-2 font-display text-xl leading-tight tracking-[-0.02em]">
                      Strategy is a working session, not a slide.
                    </p>
                  </div>
                </aside>
              ) : null}
            </div>
          </div>

          <div className={`container-page mt-12 ${reduced ? "hidden" : "hidden lg:block"}`}>
            <div className="h-px w-full overflow-hidden bg-white/10">
              <div
                ref={bar}
                className="h-px origin-left bg-gradient-to-r from-accent to-glow"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
