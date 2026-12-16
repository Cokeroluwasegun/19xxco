import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/lib/brand";
import { services, servicesPhotos } from "@/lib/content";

export function Services() {
  return (
    <section
      id="services"
      data-scene-section
      aria-labelledby="services-title"
      className="section-pad relative overflow-clip"
    >
      <div className="container-page">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SectionLabel>Services</SectionLabel>
            <Reveal>
              <h2 id="services-title" className="h2 mt-6">
                Four ways in.
                <br />
                <span className="text-muted">One team behind all of it.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              Start with the bottleneck that costs you the most. We&apos;ll tell
              you which of these actually moves the number.
            </p>
            <Link
              href="/services"
              className="link-underline mt-4 inline-block text-[12px] text-foreground/75 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Explore all services →
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <figure className="relative">
                {/* The portrait is mirrored so the technician faces the copy
                    rather than off the left edge of the page. */}
                <div className="relative aspect-[3/4] overflow-hidden border border-line bg-surface">
                  <Image
                    src={servicesPhotos.lead.src}
                    alt={servicesPhotos.lead.alt}
                    width={1200}
                    height={1600}
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="h-full w-full -scale-x-100 object-cover object-center saturate-[0.72] contrast-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,11,9,0.5),transparent_58%)]"
                  />
                </div>

                <div className="absolute -bottom-5 -right-3 w-[56%] border-4 border-background sm:-right-5">
                  <div className="relative aspect-[16/10] overflow-hidden border border-line bg-surface">
                    <Image
                      src={servicesPhotos.inset.src}
                      alt={servicesPhotos.inset.alt}
                      width={1440}
                      height={900}
                      sizes="(min-width: 1024px) 18vw, 55vw"
                      className="h-full w-full object-cover object-[58%_42%] saturate-[0.72] contrast-[1.03]"
                    />
                  </div>
                </div>
              </figure>

              <div className="mt-10 border-t border-line pt-5">
                <p className="max-w-[30ch] text-[12.5px] leading-relaxed text-muted">
                  One senior team, from the first workflow map to the last line
                  of code. No account manager in between.
                </p>
                <div className="mt-5">
                  <Button
                    href={site.bookingUrl}
                    external={site.bookingExternal}
                    variant="secondary"
                    size="md"
                    event="cta_click"
                    location="services"
                    magnetic={false}
                    withArrow
                  >
                    Talk through your bottleneck
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-line">
              {services.map((service, index) => (
                <Reveal key={service.title} delay={index * 0.05}>
                  <a
                    href={site.bookingUrl}
                    target={site.bookingExternal ? "_blank" : undefined}
                    rel={site.bookingExternal ? "noopener noreferrer" : undefined}
                    data-cursor="hover"
                    className="group grid gap-4 border-b border-line py-6 transition-colors duration-300 hover:bg-white/[0.025] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/50 sm:grid-cols-12 sm:gap-6 sm:py-8"
                  >
                    <span className="font-mono text-[10px] tracking-[0.16em] text-faint sm:col-span-1 sm:pt-1.5">
                      {service.index}
                    </span>
                    <div className="sm:col-span-5">
                      <h3 className="font-display text-[1.45rem] leading-[1.08] tracking-[-0.035em] transition-colors duration-300 group-hover:text-accent-bright sm:text-[1.7rem]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 max-w-sm text-[13px] leading-relaxed text-muted">
                        {service.summary}
                      </p>
                    </div>
                    <ul className="flex flex-wrap gap-x-3 gap-y-1.5 sm:col-span-5 sm:content-start">
                      {service.capabilities.map((capability) => (
                        <li
                          key={capability}
                          className="border-b border-line/70 pb-1 text-[11.5px] text-foreground/60"
                        >
                          {capability}
                        </li>
                      ))}
                    </ul>
                    <span
                      aria-hidden="true"
                      className="hidden self-start pt-2 text-foreground/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent sm:col-span-1 sm:block sm:justify-self-end"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.3"
                      >
                        <path
                          d="M3 10h13M11 5l5 5-5 5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-col gap-4 border border-line p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                    Not sure which one?
                  </p>
                  <p className="mt-2 max-w-sm font-display text-lg leading-snug tracking-[-0.02em]">
                    Bring the workflow. We&apos;ll map it in 30 minutes.
                  </p>
                </div>
                <Button
                  href={site.bookingUrl}
                  external={site.bookingExternal}
                  size="md"
                  event="cta_click"
                  location="services-panel"
                  magnetic={false}
                  withArrow
                >
                  Book the audit
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
