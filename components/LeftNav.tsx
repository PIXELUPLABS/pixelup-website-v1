import type { Testimonial } from "@/lib/testimonials";
import { TrustedStrip } from "./TrustedStrip";
import { CtaButtons } from "./CtaButtons";
import { TestimonialSlider } from "./TestimonialSlider";

// Homepage hero copy — pages like /call pass their own.
const defaultHeading =
  "We build brands, websites and products that command enterprise trust";
const defaultSubheading = (
  <>
    We <strong className="font-medium text-white">position your brand</strong>{" "}
    to match your ambition. Enterprise clients see a{" "}
    <strong className="font-medium text-white">market leader, not a risky bet</strong>
  </>
);

export function LeftNav({
  heading = defaultHeading,
  subheading = defaultSubheading,
  balanceHero = false,
  sticky = false,
  showTrustedStrip = true,
  headingSize = "desk:text-[30px]",
  headingFontClassName = "",
  variant = "default",
  testimonials,
  testimonialsDesktopOnly = false,
  showCtaButtons = true,
}: {
  heading?: React.ReactNode;
  subheading?: React.ReactNode;
  /** Balance/prettify hero line wrapping (no widows). Off for the homepage,
      whose H1 breaks were hand-tuned. */
  balanceHero?: boolean;
  /** Pin to the viewport instead of filling a fixed-height row — for pages
      that use native page scroll (e.g. the homepage, so the footer can sit
      below the fold) rather than an internal-scroll shell. */
  sticky?: boolean;
  /** The /clients roster is the proof element itself, so it omits the
      otherwise-repeated logo marquee while keeping the sidebar CTAs. */
  showTrustedStrip?: boolean;
  /** Desktop heading size override — defaults to the homepage/`/call` size. */
  headingSize?: string;
  /** Extra className for the heading only (e.g. a next/font className) —
      defaults to inheriting the site's usual font-display. */
  headingFontClassName?: string;
  /** The clients variant follows the dedicated Figma heading proportions
      without changing the shared sidebar treatment on other pages. */
  variant?: "default" | "clients";
  /** Cross-fading testimonial card below the trusted strip (/call). */
  testimonials?: Testimonial[];
  /** Hide the testimonial card below `desk`, for pages that place their own
      mobile copy further down (/call puts it under the booking embed so the
      embed sits right below the trusted strip). */
  testimonialsDesktopOnly?: boolean;
  /** /call drops the CTAs: the page itself is the booking embed, so the
      sidebar ends on proof instead of a competing action. */
  showCtaButtons?: boolean;
}) {
  const isClientsVariant = variant === "clients";

  return (
    // `aside`, not `nav` — this is hero copy + trusted-strip + CTAs, not a
    // list of navigation links. Matches CaseSidebar's use of `aside` for the
    // same sidebar role on case study pages.
    <aside
      className={`flex flex-col gap-8 desk:shrink-0 desk:gap-0 ${
        isClientsVariant ? "desk:w-[431px]" : "desk:w-[405px]"
      } ${
        sticky
          ? // Stuck offset = Navbar's height (h-16, 4rem) + the page shell's
            // p-5 top inset (1.25rem) = 5.25rem, so the nav sits flush below
            // the navbar instead of sliding under it, and is already at its
            // stuck position on load instead of visibly sliding into place
            // on the first bit of scroll. Height is trimmed by that same
            // offset plus the matching bottom inset (1.25rem) so it still
            // ends flush with the shell's bottom padding.
            "desk:sticky desk:top-21 desk:h-[calc(100vh-6.5rem)] desk:self-start"
          : "desk:h-full"
      }`}
    >
      {/* Header: logo + (mobile-only) hamburger.
          NOTE: this row must NOT be animated/transformed — the mobile menu
          panel inside it is absolutely positioned against the page, and a
          transform here would hijack its containing block. Animate children. */}
      {/* <div className="flex items-center justify-between">
        <div className="fade-up">
          <Logo />
        </div>
        <MobileMenu />
      </div> */}

      {/* Hero */}
      <div className={`flex flex-col ${isClientsVariant ? "gap-8" : "gap-4"}`}>
        <h1
          className={`fade-up text-[24px] font-medium leading-[1.1] text-white [animation-delay:100ms] ${
            isClientsVariant
              ? "max-w-full tracking-clients-heading desk:text-[40px]"
              : `tracking-display max-w-[22ch] ${headingSize}`
          } ${headingFontClassName} ${balanceHero ? "text-balance" : ""}`}
        >
          {heading}
        </h1>
        <p
          className={`fade-up text-[16px] [animation-delay:200ms] ${
            isClientsVariant
              ? "max-w-[400px] leading-[1.3] tracking-clients-description text-white/80"
              : "max-w-[40ch] leading-[1.2] tracking-[-0.02em] text-muted-65"
          } ${balanceHero ? "text-pretty" : ""}`}
        >
          {subheading}
        </p>
      </div>

      {/* Bottom group: callout + trusted strip + testimonials + CTAs (pinned
          to bottom on desktop) */}
      <div className="flex flex-col gap-5 desk:mt-auto">
        {/* <div className="fade-up [animation-delay:250ms]">
          <LeadCallout />
        </div> */}
        {showTrustedStrip && (
          <div className="fade-up [animation-delay:300ms]">
            <TrustedStrip />
          </div>
        )}
        {testimonials && testimonials.length > 0 && (
          <div
            className={`fade-up [animation-delay:350ms] ${
              testimonialsDesktopOnly ? "hidden desk:block" : ""
            }`}
          >
            <TestimonialSlider testimonials={testimonials} />
          </div>
        )}
        {showCtaButtons && (
          <div className="fade-up [animation-delay:400ms]">
            <CtaButtons />
          </div>
        )}
      </div>
    </aside>
  );
}
