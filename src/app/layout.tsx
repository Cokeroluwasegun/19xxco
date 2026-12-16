import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif, Schibsted_Grotesk } from "next/font/google";

import { Analytics } from "@/components/layout/Analytics";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { StickyCTA } from "@/components/layout/StickyCTA";
import { TawkChat } from "@/components/layout/TawkChat";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/brand";
import { siteGraph } from "@/lib/schema";

import "./globals.css";

const display = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();

const homeDescription =
  "Lagos studio building AI automation, WhatsApp agents, websites, apps and custom software for African SMEs. MVPs ship in 5–10 days.";

export const metadata: Metadata = {
  title: {
    default: "19xxco — AI Automation & Software Studio in Lagos",
    template: "%s — 19xxco",
  },
  description: homeDescription,
  metadataBase: new URL(site.url),
  applicationName: site.legalName,
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "technology",
  keywords: [
    "AI automation agency Lagos",
    "AI automation Nigeria",
    "WhatsApp automation for business",
    "AI agents for SMEs",
    "custom software development Lagos",
    "web app development Nigeria",
    "website design Lagos",
    "conversion landing pages Nigeria",
    "SEO services Nigeria",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification
            ? { other: { "msvalidate.01": bingVerification } }
            : {}),
        },
      }
    : {}),
  openGraph: {
    title: "19xxco — We automate the busywork. You scale the business.",
    description: homeDescription,
    url: site.url,
    siteName: site.name,
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "19xxco — We automate the busywork. You scale the business.",
    description: homeDescription,
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Browser extensions and translators (Grammarly, Dark Reader, password
    // managers, etc.) add attributes to <html>/<body> before React hydrates.
    // Those are not app state, so tell React not to flag them; children are
    // still fully checked, so real mismatches keep throwing.
    <html
      lang="en-NG"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable} ${serif.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="grain min-h-full bg-background text-foreground"
      >
        <SmoothScrollProvider>
          <Preloader />
          <CustomCursor />
          <ScrollProgress />
          <SceneCanvas />
          <SiteHeader />
          <StickyCTA />
          <div className="relative z-10 flex min-h-screen flex-col">
            {children}
            <Footer />
          </div>
        </SmoothScrollProvider>

        <Analytics />
        <TawkChat />
        <JsonLd data={siteGraph()} />
      </body>
    </html>
  );
}
