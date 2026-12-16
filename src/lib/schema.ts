import { site } from "@/lib/brand";
import { faq, services } from "@/lib/content";

/**
 * Structured data for search engines and answer engines. Every claim here
 * mirrors copy that is already on the page — nothing is invented.
 */

export const ids = {
  organization: `${site.url}/#organization`,
  website: `${site.url}/#website`,
} as const;

const areaServed = ["Nigeria", "Africa", "Worldwide"];

/** Site-wide graph rendered once in the root layout. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: site.url,
        name: site.name,
        alternateName: site.legalName,
        description: site.description,
        inLanguage: "en-NG",
        publisher: { "@id": ids.organization },
      },
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ids.organization,
        name: site.legalName,
        alternateName: site.name,
        url: site.url,
        logo: {
          "@type": "ImageObject",
          url: `${site.url}/assets/brand/icon-512.png`,
          width: 512,
          height: 512,
        },
        image: `${site.url}/opengraph-image`,
        description: site.description,
        slogan: "We automate the busywork. You scale the business.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lagos",
          addressRegion: "Lagos",
          addressCountry: "NG",
        },
        areaServed,
        knowsAbout: [
          "AI automation",
          "AI agents",
          "WhatsApp automation",
          "Workflow automation",
          "Conversation design",
          "Custom software",
          "Web development",
          "Mobile app development",
          "SEO",
          "Conversion landing pages",
        ],
        sameAs: [site.linkedin],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          url: `${site.url}/contact`,
          availableLanguage: ["English"],
          areaServed,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: services.map((service, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: { "@id": `${site.url}/services#${service.slug}` },
          })),
        },
      },
      ...services.map((service) => ({
        "@type": "Service",
        "@id": `${site.url}/services#${service.slug}`,
        name: service.title,
        serviceType: service.title,
        description: service.summary,
        url: `${site.url}/services#${service.slug}`,
        provider: { "@id": ids.organization },
        areaServed,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: service.title,
          itemListElement: service.capabilities.map((capability) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: capability },
          })),
        },
      })),
    ],
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    inLanguage: "en-NG",
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.organization },
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** Pass the subpage trail only — Home is prepended automatically. */
export function breadcrumbSchema(trail: Array<{ name: string; path: string }>) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item:
        item.path === "/" ? site.url : `${site.url}${item.path}`,
    })),
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${site.url}/contact#webpage`,
    url: `${site.url}/contact`,
    name: `Contact — ${site.name}`,
    description:
      "Book a free automation audit with 19xxco. Tell us what eats your day and we'll map what can be automated.",
    inLanguage: "en-NG",
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.organization },
  };
}
