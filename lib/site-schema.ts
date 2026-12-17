import { links } from "@/lib/projects";

const BASE_URL = "https://www.pixeluplabs.com";

/** @id of the PIXELUP LABS Organization node. Route schemas point at it
    (`about`, `publisher`, `creator`) instead of repeating the entity. */
export const organizationId = `${BASE_URL}/#organization`;

/** @id of the WebSite node. Route schemas reference it via `isPartOf`. */
export const websiteId = `${BASE_URL}/#website`;

// The canonical entity paragraph (proof-bank.md in the article workspace),
// used verbatim everywhere PIXELUP LABS is described: the Organization
// JSON-LD below. The visible About section that also showed it was removed
// on 2026-12-02 (Arjun); if the copy comes back on the page, reuse this
// string so search and answer engines never see two descriptions.
export const entityDescription =
  "PIXELUP LABS is the enterprise-readiness design partner for funded B2B startups, most of them AI-native. We rebuild brand, website, and product design around the opinion a founder holds about their market, so enterprise buyers stop hesitating before they ever book the demo. We've run this play for Greptile, Sully, Reducto, Bland, and a dozen other AI-native teams, in weeks not quarters, and we leave behind the design system so it doesn't decay when we're gone.";

/**
 * Sitewide identity: who owns the site (Organization) and the site itself
 * (WebSite). Rendered once, in the root layout's <head> (app/layout.tsx), so
 * every route serves it and every `@id` reference above resolves on the page
 * that makes it.
 *
 * It lives in <head>, not the page body, because some agent-readiness
 * audits only read JSON-LD there. Peec AI's audit reported "No JSON-LD
 * blocks were found" while the homepage was serving this same graph in
 * <body> (2026-12-17). Route-specific schema (WebPage, Article, FAQPage,
 * ...) stays in each page and links back here by `@id`.
 */
export const siteIdentitySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "PIXELUP LABS",
      url: `${BASE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/media/nav-logo.svg`,
      },
      description: entityDescription,
      sameAs: ["https://x.com/dakshpixelup", links.telegram],
      knowsAbout: [
        "Brand Identity",
        "Website Design",
        "Product Design",
        "Design Systems",
        "Motion Design",
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${BASE_URL}/`,
      name: "PIXELUP LABS",
      publisher: { "@id": organizationId },
    },
  ],
};

/**
 * Serialize data for a <script type="application/ld+json"> tag. Escapes `<`
 * so no string in the data can close the tag early (the Next.js JSON-LD
 * guide's recommendation; JSON.stringify alone doesn't).
 */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
