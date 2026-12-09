import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/lib/brand";
import { faq } from "@/lib/content";

export function Faq() {
  return (
    <section
      id="faq"
      data-scene-section
      aria-labelledby="faq-title"
      className="section-pad relative"
    >
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <SectionLabel>{faq.label}</SectionLabel>
          <Reveal>
            <h2 id="faq-title" className="h2 mt-6 max-w-[12ch]">
              {faq.title}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-muted">
              {faq.intro}
            </p>
            <div className="mt-7">
              <Button
                href={site.bookingUrl}
                external={site.bookingExternal}
                variant="secondary"
                size="md"
                event="cta_click"
                location="faq"
                magnetic={false}
                withArrow
              >
                Ask us directly
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="border-t border-line">
            {faq.items.map((item, index) => (
              <Reveal key={item.q} delay={index * 0.03}>
                <details
                  className="group border-b border-line"
                  open={index === 0 ? true : undefined}
                >
                  <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 text-left transition-colors hover:text-accent-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:py-6 [&::-webkit-details-marker]:hidden">
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[9.5px] tracking-[0.14em] text-faint">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[1.05rem] leading-snug tracking-[-0.02em] sm:text-[1.2rem]">
                        {item.q}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="relative mt-1 grid h-4 w-4 shrink-0 place-items-center text-foreground/45 transition-colors group-hover:text-accent"
                    >
                      <span className="absolute h-px w-3.5 bg-current" />
                      <span className="absolute h-3.5 w-px bg-current transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                    </span>
                  </summary>
                  <div className="pb-6 pl-8 pr-8 sm:pb-7 sm:pl-9">
                    <p className="max-w-[58ch] text-[13.5px] leading-relaxed text-muted">
                      {item.a}
                    </p>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
