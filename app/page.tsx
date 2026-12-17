import { BlogFaq } from "@/components/blog/BlogFaq";
import { Footer } from "@/components/Footer";
import { LeftNav } from "@/components/LeftNav";
import { Showcase } from "@/components/Showcase";
import { withOpenGraph } from "@/lib/open-graph";
import { sitePublished, siteUpdated } from "@/lib/site-dates";
import {
  entityDescription,
  jsonLd,
  organizationId,
  websiteId,
} from "@/lib/site-schema";

// Title, description and canonical come from app/layout.tsx.
export const generateMetadata = withOpenGraph({}, "/");

// Structured data for this page (WebPage). The agency (Organization) and the
// site (WebSite) it points at by @id are served on every route from the root
// layout's <head>; see lib/site-schema.ts.
//
// The WebPage's reason for existing is `dateModified`: without a date signal
// in JSON-LD, meta tags, or sitemap <lastmod>, crawlers and AI answer engines
// can't tell the page is current and discount it as undated. Bump
// siteUpdated.home in lib/site-dates.ts whenever the homepage content changes.
const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.pixeluplabs.com/#webpage",
  url: "https://www.pixeluplabs.com/",
  name: "PIXELUP LABS - Premium Brands and Websites",
  description:
    "We build brands, websites and products that command enterprise trust.",
  isPartOf: { "@id": websiteId },
  about: { "@id": organizationId },
  datePublished: sitePublished,
  dateModified: siteUpdated.home,
};

export default function Home() {
  return (
    <div className="relative">
      {/* Mobile: single column, page scrolls.
          Desktop (≥1200px): left nav pinned to the viewport while the showcase
          scrolls the page underneath it — once the last card passes, the nav
          unpins and the footer follows. See pixeluplabs-design-spec.md §2. */}
      <div className="relative flex flex-col gap-8 p-4 desk:flex-row desk:items-start desk:gap-0 desk:p-5">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
        />
        <LeftNav sticky />
        <div
          aria-hidden="true"
          className="hidden desk:mx-4 desk:-my-5 desk:block desk:self-stretch desk:border-l-[0.5px] desk:border-hairline"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-8">
          <Showcase scroll="page" />
          {/* Who we are, between the work and the FAQ. Same 45/55 split,
              desk:pl-5 offset and top hairline as BlogFaq, so the paragraph
              lines up with the FAQ accordion's text column below it. */}
          <section className="w-full border-t-[0.5px] border-hairline py-8">
            <div className="flex w-full flex-col gap-6 desk:flex-row desk:gap-0">
              <div className="w-full desk:w-[45%] desk:pr-5">
                <h2 className="tracking-display text-[24px] font-medium leading-tight text-white desk:text-[40px]">
                  About PIXELUP LABS
                </h2>
              </div>
              <div className="w-full desk:w-[55%] desk:pl-5">
                <p className="text-[16px] leading-[1.5] text-muted-65">
                  {entityDescription}
                </p>
              </div>
            </div>
          </section>
          <BlogFaq />
          {/* Same treatment as /blog's Footer wrapper — cancels the row's
              p-5 on this wrapper only, so Footer fills the extra space via
              its own w-full without needing any change to Footer itself. */}
          <div className="-mx-4 -mb-4 desk:-mr-5 desk:-mb-5 desk:-ml-4">
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}
