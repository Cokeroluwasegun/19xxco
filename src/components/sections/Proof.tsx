import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/lib/brand";
import { caseStudies, proof } from "@/lib/content";

export function Proof() {
  return (
    <section
      id="proof"
      data-scene-section
      aria-labelledby="proof-title"
      className="paper-section section-pad relative"
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <SectionLabel tone="light">{proof.label}</SectionLabel>
            <Reveal>
              <h2 id="proof-title" className="h2 mt-6 max-w-[16ch]">
                {proof.title}{" "}
                <span className="text-ink-muted">{proof.titleMuted}</span>
              </h2>
            </Reveal>
          </div>
          <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.1}>
              <p className="body-lg max-w-md text-muted">{proof.body}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid border-y border-line sm:grid-cols-2">
          {proof.stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.08}
              className={index === 1 ? "border-t border-line sm:border-l sm:border-t-0" : ""}
            >
              <div className={`py-8 sm:py-10 ${index === 1 ? "sm:pl-10" : "sm:pr-10"}`}>
                <p className="font-display text-[clamp(3.4rem,7vw,5.6rem)] leading-[0.9] tracking-[-0.055em]">
                  <Counter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="mt-5 text-sm font-semibold text-ink">{stat.label}</p>
                <p className="mt-1.5 max-w-xs text-[12.5px] leading-relaxed text-muted">
                  {stat.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-8 border-b border-line pb-12 sm:grid-cols-2">
          {proof.facts.map((fact, index) => (
            <Reveal key={fact.title} delay={0.05 + index * 0.05}>
              <div className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-sienna"
                />
                <div>
                  <h3 className="text-[15px] font-semibold text-ink">
                    {fact.title}
                  </h3>
                  <p className="mt-1.5 max-w-sm text-[12.5px] leading-relaxed text-muted">
                    {fact.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 grid gap-8 bg-ink p-7 text-paper sm:p-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                {caseStudies.label}
              </p>
              <h3 className="mt-4 max-w-[18ch] font-display text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.02] tracking-[-0.04em]">
                {caseStudies.title}
              </h3>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-[13px] leading-relaxed text-paper/65">
                {caseStudies.body}
              </p>
              <div className="mt-6">
                <Button
                  href={site.bookingUrl}
                  external={site.bookingExternal}
                  size="md"
                  event="cta_click"
                  location="case-studies"
                  magnetic={false}
                  withArrow
                >
                  {caseStudies.cta}
                </Button>
              </div>
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-paper/55">
                {caseStudies.note}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <figure className="mt-14">
            <div className="relative overflow-hidden border border-line bg-paper-deep">
              <Image
                src={proof.photo.src}
                alt={proof.photo.alt}
                width={1800}
                height={1125}
                sizes="(min-width: 1280px) 1260px, 100vw"
                className="scroll-plate h-[280px] w-full object-cover object-[50%_42%] saturate-[0.68] contrast-[1.04] sm:h-[380px] lg:h-[460px]"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(22,23,17,0.85)_0%,rgba(22,23,17,0.18)_42%,transparent_72%)]" />
              <figcaption className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-7">
                <p className="max-w-[30ch] font-display text-xl leading-tight tracking-[-0.025em] text-paper sm:text-2xl">
                  {proof.photo.line}
                </p>
              </figcaption>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
