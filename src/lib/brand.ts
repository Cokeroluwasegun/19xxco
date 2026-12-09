/**
 * Brand constants — single source of truth for names, links and asset paths.
 * Keep copy here in sync with AGENTS.md (never invent claims).
 */

const bookingUrl =
  process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || "/#contact";

export const site = {
  name: "19xxco",
  legalName: "Nineteenxxco Business Venture",
  description:
    "AI automation, conversion landing pages, websites, custom software and apps for African SMEs. MVPs in 5–10 days.",
  url: "https://19xxco.com",
  /** Update once a year — a literal keeps the build static. */
  copyrightYear: 2026,
  linkedin:
    "https://www.linkedin.com/company/nine-teenxxco-business-venture",
  /** Booking form for the audit, or the on-page form if unset. */
  bookingUrl,
  bookingExternal: /^https?:\/\//.test(bookingUrl),
} as const;

export const assets = {
  /** Full lockup: "19" mark, XXCO, EST 2019 badge and curved wordmark. */
  logoFull: "/assets/brand/19xxco-logo.png",
  /** The "19" mark alone — use in the navbar, favicons and app icons. */
  logoMark: "/assets/brand/19xxco-mark.png",
} as const;

/** Intrinsic pixel sizes, so next/image never causes layout shift. */
export const logoSize = {
  full: { width: 351, height: 320 },
  mark: { width: 249, height: 202 },
} as const;
