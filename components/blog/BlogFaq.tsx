import Image from "next/image";
import faqBg from "@/public/media/faq-bg.png";
import { CaseFaq } from "@/components/case-study/CaseFaq";
import { faqHeading, pixelupFaq } from "@/lib/case-studies";

/** Standalone, full-width FAQ block for /blog and the homepage, on both
    sitting directly above the Footer — same shared pixelupFaq
    content and CaseFaq accordion as the case study pages. Heading in the
    left 45%, accordion in the right 55% (not SectionShell — that hardcodes
    case-study-sidebar-specific padding, see DESIGN.md §14). Matches
    BlogList's 45/55 split and desk:pl-5 offset so the accordion's text
    lines up with BlogList's title/date column above it, instead of sitting
    at the different x-position a 50/50 split would put it at. Top hairline
    + breathing room matches the site's other full-width sections (Footer).
    The section bleeds through the column's padding (to the sidebar divider
    on the left and the page edge on the right) so its top rule meets them,
    as every rule does on the case studies; the cells put the padding back.
    The accordion's own question dividers stay inside the padding (Arjun,
    2026-12-02). Every page that uses it (homepage, /clients, /blog) has
    that sidebar. */
export function BlogFaq() {
  return (
    <section className="-mx-4 border-t-[0.5px] border-hairline py-8 desk:-ml-4 desk:-mr-5">
      <div className="flex w-full flex-col gap-6 desk:flex-row desk:gap-0">
        <div className="relative w-full overflow-hidden px-4 desk:w-[45%] desk:pl-4 desk:pr-5">
          {/* Decorative, so aria-hidden; still a real alt because Bing's
              site scan reports alt="" as missing. */}
          <Image
            src={faqBg}
            alt="Background pattern"
            aria-hidden="true"
            fill
            sizes="(min-width: 1200px) 45vw, 100vw"
            className="scale-110 object-cover -translate-x-20 -translate-y-12"
          />
          <h2 className="relative tracking-display text-[24px] font-medium leading-tight text-white desk:text-[40px]">
            {faqHeading}
          </h2>
        </div>
        <div className="w-full px-4 desk:w-[55%] desk:px-5">
          <CaseFaq items={pixelupFaq} />
        </div>
      </div>
    </section>
  );
}
