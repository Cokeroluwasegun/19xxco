import type { Metadata } from "next";

import { ContactForm } from "@/components/sections/ContactForm";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/lib/brand";
import { finalCta } from "@/lib/content";
import { breadcrumbSchema, contactPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Free Automation Audit",
  description:
    "Book a free automation audit with 19xxco. Tell us what eats your day and we'll map what can be automated — usually a reply within 4 hours.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="paper-section">
      <section className="container-page grid gap-12 pb-24 pt-36 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Breadcrumbs trail={[{ name: "Contact", href: "/contact" }]} />
          <SectionLabel tone="light" className="mt-5">
            Contact
          </SectionLabel>
          <h1 className="display-lg mt-6 max-w-[13ch]">
            Let&apos;s find the busywork.
          </h1>
          <p className="body-lg mt-6 max-w-md text-muted">
            One short conversation is usually enough to see what&apos;s worth
            automating first. No pitch deck, no pressure.
          </p>

          <div className="mt-8">
            <Button
              href={site.bookingUrl}
              external={site.bookingExternal}
              variant="ink"
              event="booking_click"
              location="contact"
              withArrow
            >
              Book a free automation audit
            </Button>
          </div>
          <p className="mt-4 text-[11.5px] leading-relaxed text-faint">
            {finalCta.formNote}
          </p>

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

          <section
            aria-labelledby="next-steps-title"
            className="mt-12 border-t border-line pt-8"
          >
            <h2
              id="next-steps-title"
              className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint"
            >
              What happens next
            </h2>
            <ol className="mt-5 flex flex-col gap-5 text-sm leading-relaxed">
              <li className="flex gap-3">
                <span className="font-mono text-[10px] tracking-[0.16em] text-sienna">
                  01
                </span>
                <span className="text-ink/80">
                  You send the form. We read it and reply — usually within
                  about 4 hours.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-[10px] tracking-[0.16em] text-sienna">
                  02
                </span>
                <span className="text-ink/80">
                  A free 30-minute audit. We map how orders, enquiries and
                  follow-ups move today, and where automation pays first.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-[10px] tracking-[0.16em] text-sienna">
                  03
                </span>
                <span className="text-ink/80">
                  A written plan and fixed quote for the first build. You
                  approve before anything starts.
                </span>
              </li>
            </ol>
          </section>
        </div>

        <div className="ink-scope lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </section>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <JsonLd data={contactPageSchema()} />
    </main>
  );
}
