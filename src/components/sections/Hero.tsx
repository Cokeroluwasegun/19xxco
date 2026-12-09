import type { CSSProperties } from "react";

import { HeroMotion } from "@/components/sections/HeroMotion";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/brand";
import { hero } from "@/lib/content";

const lines = [
  ["We", "automate", "the", "busywork."],
  ["You", "scale", "the", "business."],
];

/**
 * Server-rendered hero. The entrance is pure CSS, so the headline and the
 * supporting copy paint immediately — no hydration needed before LCP.
 */
export function Hero() {
  let wordIndex = 0;

  return (
    <section
      id="hero"
      data-scene-section
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-between pb-0 pt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(10,11,9,0.7)_0%,rgba(10,11,9,0.3)_42%,rgba(10,11,9,0)_68%)]"
      />

      <div className="container-page relative">
        <div
          className="hero-fade flex items-center justify-between gap-6 border-b border-line pb-4"
          style={{ animationDelay: "0.1s" }}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/55">
            {hero.kicker}
          </p>
          <p className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/55 sm:block">
            Lagos, Nigeria · Working worldwide
          </p>
        </div>

        <div className="mt-10 grid gap-12 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <h1 id="hero-title" className="display-xl max-w-[12ch] text-balance">
              {lines.map((line, lineIndex) => (
                <span key={lineIndex} className="block overflow-hidden pb-[0.05em]">
                  {line.map((text, index) => {
                    const delayIndex = wordIndex;
                    wordIndex += 1;
                    const isAccent = text === "busywork.";
                    return (
                      <span
                        key={`${text}-${index}`}
                        className="inline-block overflow-hidden align-bottom"
                      >
                        <span
                          className={`hero-word inline-block ${
                            isAccent ? "serif-accent text-accent" : ""
                          }`}
                          style={{ "--i": delayIndex } as CSSProperties}
                        >
                          {text}
                        </span>
                        {index < line.length - 1 ? <span>&nbsp;</span> : null}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>

            <div
              className="hero-rise mt-8 grid max-w-xl gap-7 sm:grid-cols-[1fr_auto] sm:items-end"
              style={{ animationDelay: "0.34s" }}
            >
              <div>
                <p className="body-lg text-muted">{hero.sub}</p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Button
                    href={site.bookingUrl}
                    external={site.bookingExternal}
                    event="cta_click"
                    location="hero"
                    withArrow
                  >
                    {hero.primaryCta}
                  </Button>
                  <Button
                    href="#problem"
                    variant="secondary"
                    event="cta_click"
                    location="hero-secondary"
                  >
                    {hero.secondaryCta}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroMotion />
          </div>
        </div>
      </div>

      <div className="container-page relative mt-10 sm:mt-12">
        <dl className="hero-fade grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line py-5 sm:grid-cols-4 sm:py-6">
          {hero.meta.map((item, index) => (
            <div
              key={item.label}
              className="flex flex-col gap-1.5 sm:border-l sm:border-line sm:pl-5 sm:first:border-l-0 sm:first:pl-0"
              style={{ animationDelay: `${0.55 + index * 0.07}s` }}
            >
              <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-foreground/55">
                {item.label}
              </dt>
              <dd className="font-display text-[15px] tracking-[-0.015em] text-foreground/90">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
