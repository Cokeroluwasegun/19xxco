import type { Metadata } from "next";

import { site } from "@/lib/brand";

/** year-month-day of the last meaningful content update, used by the sitemap. */
export const lastModified = "2026-12-16";

export const socialCard = {
  alt: "19xxco — We automate the busywork. You scale the business.",
} as const;

type PageSeo = {
  title: string;
  description: string;
  /** Root-relative path, e.g. "/services". */
  path: string;
};

/**
 * Per-page metadata. Child pages must declare their own Open Graph fields:
 * Next.js replaces the parent `openGraph` object instead of merging it, so
 * without this every shared subpage previews as the home page.
 *
 * The social image itself comes from `app/opengraph-image.tsx` / `twitter-image.tsx`
 * and is inherited by every route.
 */
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const url = path === "/" || path === "" ? site.url : `${site.url}${path}`;
  const socialTitle = `${title} — ${site.name}`;

  return {
    title,
    description,
    alternates: { canonical: path || "/" },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: site.name,
      locale: "en_NG",
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: socialCard.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [
        {
          url: "/twitter-image",
          width: 1200,
          height: 630,
          alt: socialCard.alt,
        },
      ],
    },
  };
}
