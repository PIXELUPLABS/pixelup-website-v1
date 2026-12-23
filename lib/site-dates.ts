/**
 * Content-updated dates per route — the single source of truth for every
 * freshness signal the site emits (sitemap `<lastmod>` and JSON-LD
 * `dateModified`). Crawlers and AI answer engines both use these to decide
 * whether a page is current enough to cite.
 *
 * Bump a route's entry when that route's *content* changes. Deliberately not
 * `new Date()` at build time: that would claim every page was updated on
 * every deploy, including CSS-only ones, and Google drops `<lastmod>` from
 * consideration entirely once it decides a site's values are unreliable.
 *
 * Seeded from `git log -1` on each route's content source, so the starting
 * values are real dates rather than invented ones.
 *
 * Blog posts are not listed here — they already carry their own
 * `publishedDate` / `updatedDate` in lib/blog.ts, which is what those routes
 * and their sitemap entries use.
 */
export const siteUpdated = {
  /** /referral: app/referral/page.tsx and lib/referral.ts. */
  referral: "2026-11-07",
  home: "2026-12-17",
  call: "2026-12-17",
  explorations: "2026-09-30",
  clients: "2026-12-17",
  privacy: "2026-11-05",
  /** /faq: lib/faq.ts. Its FAQPage `datePublished` stays pinned to 2026-10-27 in lib/faq.ts. */
  faq: "2026-11-20",
  /** The /case-studies index only. Each study carries its own published /
      updated dates on `publication` in lib/case-studies.ts. */
  caseStudies: "2026-11-23",
  /** /industry/developer-tools: app/industry/developer-tools/page.tsx, the developer tools industry
      page. Its FAQPage `datePublished` stays pinned to 2026-12-15. */
  developerTools: "2026-12-23",
  /** /industry/saas and /industry/ai: their page.tsx files. Each FAQPage
      `datePublished` stays pinned to 2026-12-22. */
  saas: "2026-12-23",
  ai: "2026-12-23",
  /** Swipe by PIXELUP LABS. Live but deliberately unlisted: noindex, out of
      the sitemap, and unlinked (it exists for tool directory listings). */
  swipe: "2026-10-22",
  /** For YC founders. On staging only; not in the sitemap or the nav. */
  yc: "2026-11-17",
  /** Services. On staging only: in the top nav there, not in the sitemap. */
  services: "2026-11-26",
} as const;

/** First public commit of the site — used as `datePublished` on the homepage. */
export const sitePublished = "2026-07-03";
