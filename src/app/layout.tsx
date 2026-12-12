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
import { site } from "@/lib/brand";
import { services } from "@/lib/content";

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

export const metadata: Metadata = {
  title: {
    default: "19xxco — AI automation, software & apps for growing businesses",
    template: "%s — 19xxco",
  },
  description: site.description,
  metadataBase: new URL(site.url),
  applicationName: site.legalName,
  keywords: [
    "AI automation Nigeria",
    "WhatsApp automation",
    "custom software Lagos",
    "web app development Nigeria",
    "conversion landing pages Nigeria",
    "website design Lagos",
    "AI agents for SMEs",
  ],
  openGraph: {
    title: "19xxco — We automate the busywork. You scale the business.",
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "19xxco — We automate the busywork. You scale the business.",
    description: site.description,
  },
  alternates: { canonical: "/" },
};

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  logo: `${site.url}/assets/brand/icon-512.png`,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  sameAs: [site.linkedin],
  makesOffer: services.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.title,
      description: service.summary,
      provider: { "@type": "Organization", name: site.legalName },
      areaServed: ["Nigeria", "Africa", "Worldwide"],
    },
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Browser extensions and translators (Grammarly, Dark Reader, password
    // managers, etc.) add attributes to <html>/<body> before React hydrates.
    // Those are not app state, so tell React not to flag them; children are
    // still fully checked, so real mismatches keep throwing.
    <html
      lang="en"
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }}
        />
      </body>
    </html>
  );
}
