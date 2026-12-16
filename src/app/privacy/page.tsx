import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How 19xxco handles the information you send us.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main className="paper-section pt-36">
      <div className="container-page max-w-3xl pb-28">
        <Breadcrumbs
          trail={[{ name: "Privacy", href: "/privacy" }]}
        />
        <p className="eyebrow mt-6">Legal</p>
        <h1 className="display-lg mt-6">Privacy</h1>
        <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-faint">
          Placeholder — review before launch
        </p>

        <div className="mt-12 flex flex-col gap-10 text-sm leading-relaxed text-muted">
          <section>
            <h2 className="h3 text-ink">What we collect</h2>
            <p className="mt-3">
              Only what you send through the contact form: your name, email,
              optional WhatsApp number, business type and a description of what
              you want to automate. Nothing else is requested.
            </p>
          </section>

          <section>
            <h2 className="h3 text-ink">Why we collect it</h2>
            <p className="mt-3">
              To reply to your enquiry and prepare for the audit call. We do not
              sell it, rent it or add you to a marketing list you didn&apos;t ask
              for.
            </p>
          </section>

          <section>
            <h2 className="h3 text-ink">Where it goes</h2>
            <p className="mt-3">
              Form submissions are stored in a private Google Sheet so the team
              can respond. The live chat widget is provided by Tawk.to, which
              stores the conversation and sets its own cookies so the chat keeps
              working across pages; we only keep the transcript to answer you.
              Analytics is cookie-free and aggregate. If this changes, this page
              changes first.
            </p>
          </section>

          <section>
            <h2 className="h3 text-ink">Your choices</h2>
            <p className="mt-3">
              Ask us to delete anything you&apos;ve sent at any time by writing
              to the team on LinkedIn or through the contact form.
            </p>
          </section>

          <p className="border-t border-line pt-6 text-xs text-faint">
            This is a placeholder policy for the build. Replace it with reviewed
            legal copy before launch.
          </p>
        </div>

        <Link
          href="/"
          className="mt-10 inline-block text-[13px] text-ink/70 underline decoration-ink/25 underline-offset-4 hover:text-ink"
        >
          ← Back to home
        </Link>
      </div>
      <JsonLd data={breadcrumbSchema([{ name: "Privacy", path: "/privacy" }])} />
    </main>
  );
}
