import { ContactForm } from "@/components/sections/ContactForm";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/lib/brand";
import { finalCta } from "@/lib/content";

export function FinalCTA() {
  return (
    <section
      id="contact"
      data-scene-section
      aria-labelledby="cta-title"
      className="paper-section section-pad relative"
    >
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionLabel tone="light">{finalCta.label}</SectionLabel>
          <Reveal>
            <h2 id="cta-title" className="h2 mt-6 max-w-[13ch]">
              Bring us the messiest part of your business.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="body-lg mt-6 max-w-md text-muted">{finalCta.body}</p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8">
              <Button
                href={site.bookingUrl}
                external={site.bookingExternal}
                variant="ink"
                event="cta_click"
                location="final"
                withArrow
              >
                Book a free automation audit
              </Button>
            </div>
            <p className="mt-4 text-[11.5px] leading-relaxed text-faint">
              {finalCta.formNote}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-12 border-t border-line text-sm">
              <div className="flex items-center justify-between gap-4 border-b border-line py-3.5">
                <dt className="text-faint">Based in</dt>
                <dd className="text-ink">Lagos, Nigeria</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-line py-3.5">
                <dt className="text-faint">Working</dt>
                <dd className="text-ink">Async, worldwide</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-line py-3.5">
                <dt className="text-faint">LinkedIn</dt>
                <dd>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-ink"
                  >
                    Nineteenxxco Business Venture
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="ink-scope lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
