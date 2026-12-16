import type { Metadata } from "next";
import Image from "next/image";

import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/lib/brand";
import { buildShowcase, caseStudies } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Work & Case Studies",
  description:
    "First case studies coming soon. In the meantime, here is the kind of system we build: workflow automation, conversion pages and the back office that keeps them running. No borrowed logos, no invented numbers.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <main>
      <section className="pb-20 pt-36">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <Breadcrumbs trail={[{ name: "Work", href: "/work" }]} />
            <SectionLabel className="mt-5">Work</SectionLabel>
            <h1 className="display-lg mt-6 max-w-[18ch]">
              First case studies{" "}
              <span className="serif-accent text-accent">coming soon.</span>
            </h1>
            <p className="body-lg mt-7 max-w-xl text-muted">
              We&apos;re early and we&apos;d rather be honest about it. This page
              stays empty until there are real systems, real numbers and clients
              willing to be named.
            </p>
            <div className="mt-8">
              <Button
                href={site.bookingUrl}
                external={site.bookingExternal}
                event="cta_click"
                location="work-hero"
                withArrow
              >
                Be the first case study
              </Button>
            </div>
          </div>

          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden border border-line bg-surface">
              <Image
                src="/assets/images/lagos-team-meeting.jpg"
                alt="A corporate team in a meeting at a Lagos office"
                width={1600}
                height={1067}
                priority
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="h-full w-full object-cover object-[50%_45%] saturate-[0.68] contrast-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,11,9,0.45),transparent_55%)]" />
            </div>
          </figure>
        </div>
      </section>

      <section className="paper-section section-pad">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionLabel tone="light">What a first build looks like</SectionLabel>
              <h2 className="h2 mt-6 max-w-[15ch]">
                Three parts.{" "}
                <span className="text-ink-muted">One loop that holds.</span>
              </h2>
            </div>
            <p className="body-lg max-w-xs text-muted lg:col-span-4 lg:col-start-9 lg:self-end">
              Scoped to one bottleneck, shipped in days, then extended when the
              numbers justify it.
            </p>
          </div>

          <div className="mt-14 grid gap-px border-t border-line md:grid-cols-3">
            {buildShowcase.steps.map((step, index) => (
              <Reveal key={step.name} delay={index * 0.06} className="h-full">
                <article className="flex h-full flex-col border-b border-line py-8 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                  <p className="font-mono text-[10px] tracking-[0.08em] text-sienna">
                    {step.index} — {step.name}
                  </p>
                  <h3 className="mt-4 max-w-[22ch] font-display text-[1.5rem] leading-[1.08] tracking-[-0.035em]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted">
                    {step.body}
                  </p>
                  <ul className="mt-6 flex flex-col gap-2 border-t border-line pt-5">
                    {step.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2.5 text-[12px] text-ink/70"
                      >
                        <span className="h-px w-3 bg-sienna/60" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 max-w-md text-[11px] leading-relaxed text-faint">
            {buildShowcase.note}
          </p>

          <Reveal delay={0.1}>
            <div className="mt-16 grid gap-8 bg-ink p-7 text-paper sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                  {caseStudies.label}
                </p>
                <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.03] tracking-[-0.04em]">
                  Want the first case study to be yours?
                </h2>
                <p className="mt-3 max-w-md text-[13px] leading-relaxed text-paper/65">
                  We work closely with a small number of early clients. That
                  means senior attention and a real outcome to point at.
                </p>
              </div>
              <div className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
                <Button
                  href={site.bookingUrl}
                  external={site.bookingExternal}
                  event="cta_click"
                  location="work"
                  withArrow
                >
                  {caseStudies.cta}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema([{ name: "Work", path: "/work" }])} />
    </main>
  );
}
