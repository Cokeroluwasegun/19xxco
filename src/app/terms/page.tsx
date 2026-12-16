import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: "The terms that apply to using the 19xxco website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <main className="paper-section pt-36">
      <div className="container-page max-w-3xl pb-28">
        <Breadcrumbs trail={[{ name: "Terms", href: "/terms" }]} />
        <p className="eyebrow mt-6">Legal</p>
        <h1 className="display-lg mt-6">Terms</h1>
        <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-faint">
          Placeholder — review before launch
        </p>

        <div className="mt-12 flex flex-col gap-10 text-sm leading-relaxed text-muted">
          <section>
            <h2 className="h3 text-ink">Using this site</h2>
            <p className="mt-3">
              The content here is for information. It isn&apos;t a quote, a
              contract or a guarantee of results. Any engagement is governed by a
              separate written agreement.
            </p>
          </section>

          <section>
            <h2 className="h3 text-ink">Estimates</h2>
            <p className="mt-3">
              Timelines such as &ldquo;MVPs in 5–10 days&rdquo; describe typical
              delivery for an approved scope. Actual timing depends on the scope,
              feedback speed and third-party services.
            </p>
          </section>

          <section>
            <h2 className="h3 text-ink">Sample screens</h2>
            <p className="mt-3">
              Chats, storefronts and dashboard figures shown on this site are
              illustrative sample data, not client results.
            </p>
          </section>

          <section>
            <h2 className="h3 text-ink">Contact</h2>
            <p className="mt-3">
              Questions about these terms can go through the contact form or our
              LinkedIn page.
            </p>
          </section>

          <p className="border-t border-line pt-6 text-xs text-faint">
            This is a placeholder for the build. Replace it with reviewed legal
            copy before launch.
          </p>
        </div>

        <Link
          href="/"
          className="mt-10 inline-block text-[13px] text-ink/70 underline decoration-ink/25 underline-offset-4 hover:text-ink"
        >
          ← Back to home
        </Link>
      </div>
      <JsonLd data={breadcrumbSchema([{ name: "Terms", path: "/terms" }])} />
    </main>
  );
}
