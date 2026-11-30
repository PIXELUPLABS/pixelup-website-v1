import type { Metadata } from "next";
import { CalEmbed } from "@/components/CalEmbed";
import { Footer } from "@/components/Footer";
import { LeftNav } from "@/components/LeftNav";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { callPageTestimonials } from "@/lib/testimonials";

export const metadata: Metadata = {
  title: "Book a Call - PIXELUP LABS",
  description:
    "Book a discovery call with PIXELUP LABS: brands, websites and products that command enterprise trust.",
  alternates: { canonical: "/call" },
  // No `images`: app/call/opengraph-image.jpg fills it (see lib/open-graph.ts).
  openGraph: { type: "website", url: "/call" },
};

export default function CallPage() {
  return (
    <>
      {/* Same shell as the homepage: static left nav + right column. The Cal
          embed manages its own internal scrolling inside the fixed-height shell.
          Height is trimmed by the sticky Navbar's height (h-16, 4rem) so the
          shell + navbar together fill exactly one viewport instead of overflowing it. */}
      <div className="relative flex flex-col gap-8 p-4 desk:h-[calc(100vh-4rem)] desk:flex-row desk:gap-8 desk:overflow-hidden desk:p-5">
        <LeftNav
          heading="We love working with bold founders who are tired of the ordinary"
          subheading="Brands, Websites and product design that leaves a lasting impression."
          balanceHero
          testimonials={callPageTestimonials}
          testimonialsDesktopOnly
          showCtaButtons={false}
        />
        {/* `main` — this is the page's primary content region. */}
        <main
          aria-label="Book a discovery call"
          className="no-scrollbar min-h-[640px] desk:h-full desk:min-h-0 desk:flex-1 desk:overflow-y-auto"
        >
          <CalEmbed />
        </main>
        {/* Mobile only: the testimonial card moves below the booking embed so
            the embed sits right under the trusted strip. On desktop it stays in
            the sidebar (LeftNav hides its own copy below `desk`). */}
        <div className="desk:hidden">
          <TestimonialSlider testimonials={callPageTestimonials} />
        </div>
      </div>
      <Footer />
    </>
  );
}
