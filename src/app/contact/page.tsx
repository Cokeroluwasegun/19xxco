import type { Metadata } from "next";

import { ContactForm } from "@/components/sections/ContactForm";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/lib/brand";
import { finalCta } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free automation audit with 19xxco. Tell us what eats your day and we'll map what can be automated.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="paper-section">
      <section className="container-page grid gap-12 pb-24 pt-36 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionLabel tone="light">Contact</SectionLabel>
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
        </div>

        <div className="ink-scope lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
