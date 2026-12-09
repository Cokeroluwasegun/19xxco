import type { Metadata } from "next";
import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/lib/brand";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI automation and integration, custom software, web and mobile apps, and marketing — one full-stack team in Lagos.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main>
      <section className="pb-20 pt-36">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <SectionLabel>Services</SectionLabel>
            <h1 className="display-lg mt-6 max-w-[20ch]">
              Automation, websites, apps and marketing —{" "}
              <span className="text-muted">built as one system.</span>
            </h1>
            <p className="body-lg mt-7 max-w-xl text-muted">
              Most agencies sell you a website. We look at how the business
              actually runs, then build the smallest system that removes the
              most work.
            </p>
            <div className="mt-8">
              <Button
                href={site.bookingUrl}
                external={site.bookingExternal}
                event="cta_click"
                location="services-hero"
                withArrow
              >
                Book a free automation audit
              </Button>
            </div>
          </div>

          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden border border-line bg-surface">
              <Image
                src="/assets/images/lagos-collaboration.jpg"
                alt="Colleagues reviewing work together in a Lagos office"
                width={1800}
                height={1200}
                priority
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="scroll-plate h-full w-full object-cover object-[50%_38%] saturate-[0.7] contrast-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,11,9,0.5),transparent_55%)]" />
            </div>
          </figure>
        </div>
      </section>

      <section className="paper-section section-pad">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionLabel tone="light">Capabilities</SectionLabel>
              <h2 className="h2 mt-6 max-w-[13ch]">
                Pick the bottleneck.{" "}
                <span className="serif-accent text-sienna">We&apos;ll map the rest.</span>
              </h2>
            </div>
            <p className="body-lg max-w-md text-muted lg:col-span-5 lg:col-start-8 lg:self-end">
              Every engagement starts with the workflow, not the deliverable.
              The scope is written down and priced before work begins.
            </p>
          </div>

          <div className="mt-14 border-t border-line">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.04}>
                <article className="grid gap-5 border-b border-line py-9 md:grid-cols-12 md:gap-6 md:py-12">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-sienna md:col-span-1 md:pt-1.5">
                    {service.index}
                  </span>
                  <div className="md:col-span-5">
                    <h2 className="font-display text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.05] tracking-[-0.04em]">
                      {service.title}
                    </h2>
                    <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-muted">
                      {service.summary}
                    </p>
                  </div>
                  <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 md:col-span-5 md:col-start-8">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="border-b border-line/80 pb-2 text-[12.5px] text-ink/70"
                      >
                        {capability}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.08}>
            <div className="mt-12 grid gap-8 bg-ink p-7 text-paper sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                  Not sure where to start?
                </p>
                <h2 className="mt-3 max-w-[20ch] font-display text-[clamp(1.7rem,3.2vw,2.6rem)] leading-[1.03] tracking-[-0.04em]">
                  Bring the messiest workflow. We&apos;ll map it in 30 minutes.
                </h2>
              </div>
              <div className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
                <Button
                  href={site.bookingUrl}
                  external={site.bookingExternal}
                  event="cta_click"
                  location="services-footer"
                  withArrow
                >
                  Book the audit
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
