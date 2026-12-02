import Image from "next/image";
import {
  clientReviews,
  reviewSources,
  type ReviewSource,
  type Testimonial,
} from "@/lib/testimonials";
import { ArrowIcon } from "./ArrowIcon";
import { ReviewSlider } from "./ReviewSlider";
import { reviewsId } from "./reviews-anchor";

/**
 * Where the section sits, which sets its grid:
 * - "column": inside a page's padded content column (homepage, /clients,
 *   /blog, blog posts, /case-studies, /faq, /swipe). Same 45/55 split and
 *   desk:pl-5 offset as BlogFaq, so the quotes' right column lines up with
 *   the FAQ accordion's; the slider draws its own rule between the pair.
 *   That rule runs to the section's bottom edge, which must meet the next
 *   hairline (BlogFaq's top rule, the Footer box): in a gap-8 column the
 *   page passes className="-mb-8" to close the gap, as on the case studies,
 *   where the centre rule never breaks.
 * - "inset": inside a case study, whose layout already draws the centre rule.
 *   50/50 with 24px cell padding, like SectionShell's rows.
 */
type Layout = "column" | "inset";

const grid = {
  column: {
    section: "pt-8",
    header: "flex flex-col gap-6 desk:flex-row desk:gap-0",
    headingCell: "desk:w-[45%] desk:pr-5",
    introCell: "desk:w-[55%] desk:pl-5",
    heading:
      "tracking-display text-[24px] font-medium leading-tight text-white desk:text-[40px]",
    track: "mt-8",
    left: "py-8 desk:w-[45%] desk:pr-5 desk:border-r-[0.5px] desk:border-hairline",
    right: "py-8 desk:w-[55%] desk:pl-5",
    filler: "desk:w-[55%] py-8 desk:pl-5",
    controls: "",
    counter: "w-1/2 pt-6 pb-8 desk:w-[45%] desk:pr-5 desk:border-r-[0.5px] desk:border-hairline",
    arrows: "w-1/2 pt-6 pb-8 desk:w-[55%] desk:pl-5",
  },
  inset: {
    section: "",
    header: "flex flex-col desk:flex-row",
    headingCell: "p-6 desk:w-1/2",
    introCell: "px-6 pb-6 desk:w-1/2 desk:p-6",
    heading:
      "text-balance text-[24px] font-medium leading-tight tracking-[-0.02em] text-white desk:text-[48px]",
    track: "",
    left: "p-6 desk:w-1/2",
    right: "p-6 desk:w-1/2",
    filler: "p-6 desk:w-1/2",
    controls: "",
    counter: "w-1/2 p-6",
    arrows: "w-1/2 p-6",
  },
} satisfies Record<Layout, Record<string, string>>;

// Per-mark heights so the wordmarks sit optically level (TestimonialSlider's
// table, a step up for the wider cell). Marks not listed use the default.
const logoHeightBySlug: Record<string, string> = {
  greptile: "h-[22px]",
  henrylabs: "h-4",
  replay: "h-6",
  "synthio-labs": "h-4",
  "varick-agents": "h-4",
};
const defaultLogoHeight = "h-5";

// Photos shot wider than a headshot, pulled in so the face fills the circle
// like the others. The origin is the face, so it stays put as the photo scales.
const photoFrameBySlug: Record<string, string> = {
  autumn: "origin-[50%_35%] scale-[1.3]",
  valley: "origin-[55%_45%] scale-[1.2]",
  henrylabs: "origin-[50%_40%] scale-[1.55]",
  replay: "origin-[30%_42%] scale-[1.7]",
  "synthio-labs": "origin-[50%_18%] scale-[2.1]",
};

const sourceLink =
  "flex shrink-0 items-center gap-1 font-mono text-[12px] uppercase leading-none tracking-wide text-white/40 transition-colors hover:text-white";

const introLink =
  "text-white underline decoration-white/40 underline-offset-2 transition-colors hover:decoration-white";

function Wordmark({ review }: { review: Testimonial }) {
  if (!review.logo) return null;
  return (
    <Image
      src={review.logo.src}
      alt=""
      width={review.logo.width}
      height={review.logo.height}
      className={`${
        logoHeightBySlug[review.slug] ?? defaultLogoHeight
      } w-auto opacity-70 brightness-0 invert`}
    />
  );
}

/** "Contra" / "Clutch" / "X": the public page the quote can be checked
    against. Quotes from Slack have none. */
function Source({ review }: { review: Testimonial }) {
  const source = review.source ? reviewSources[review.source] : review.sourceLink;
  if (!source) return null;
  return (
    <a
      href={source.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${review.name}'s review on ${source.name} (opens in a new tab)`}
      className={sourceLink}
    >
      {source.name}
      <ArrowIcon size={12} />
    </a>
  );
}

/**
 * The reviewer's photo, round like the case study testimonial's headshot.
 * Greyscale until its review is hovered, so photos from different sources sit
 * on the page as one set. The name beside it is the text alternative.
 * Without a photo, the reviewer's initials fill the same circle.
 */
function Person({ review, className = "" }: { review: Testimonial; className?: string }) {
  const initials = review.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
  return (
    <figcaption className={`flex items-center gap-3 ${className}`}>
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-[0.5px] border-hairline bg-white/[0.04]">
        {review.photo ? (
          <Image
            src={review.photo}
            alt=""
            fill
            sizes="48px"
            className={`object-cover grayscale transition-[filter] duration-300 group-hover/review:grayscale-0 motion-reduce:transition-none ${
              photoFrameBySlug[review.slug] ?? ""
            }`}
          />
        ) : (
          <span aria-hidden="true" className="font-mono text-[14px] uppercase text-white/60">
            {initials}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-[16px] leading-[1.3] text-white">{review.name}</span>
        {(review.role || review.company) && (
          <span className="text-[14px] leading-[1.3] text-white/60">
            {[review.role, review.company].filter(Boolean).join(", ")}
          </span>
        )}
      </div>
    </figcaption>
  );
}

function ratingLabel(source: ReviewSource) {
  const { rating, name } = reviewSources[source];
  return `${rating} on ${name}`;
}

/**
 * "What our clients say": the reviews section on every page except /call
 * (whose sidebar has TestimonialSlider). A heading row with the H2 and the two
 * public ratings, then a slider (ReviewSlider) of hairline cells, two to a
 * view from desk up and one below it: wordmark and source, the quote, the
 * reviewer's photo with name and role.
 *
 * From desk up only the left slide of each pair is a snap point, so every
 * view is a full pair. An odd count closes on a slide that links to the
 * review pages.
 */
export function ClientReviews({
  layout = "column",
  reviews = clientReviews,
  lead,
  className = "",
}: {
  layout?: Layout;
  /** Defaults to clientReviews (lib/testimonials.ts). */
  reviews?: Testimonial[];
  /** A testimonial slug to open the slider with: a case study passes its own
      slug, so the first quote is from the client the page is about. */
  lead?: string;
  /** "-mb-8" in a gap-8 column, so the section meets the next hairline. */
  className?: string;
}) {
  const shown = [
    ...reviews.filter((review) => review.slug === lead),
    ...reviews.filter((review) => review.slug !== lead),
  ];
  if (shown.length === 0) return null;

  const g = grid[layout];
  const { contra, clutch } = reviewSources;

  return (
    // id: the nav's Testimonials link (reviews-anchor.ts). scroll-mt-16 keeps
    // the heading clear of the sticky h-16 Navbar.
    <section
      id={reviewsId}
      aria-labelledby="reviews-heading"
      className={`w-full scroll-mt-16 border-t-[0.5px] border-hairline ${g.section} ${className}`}
    >
      <div className={g.header}>
        <div className={g.headingCell}>
          <h2 id="reviews-heading" className={g.heading}>
            What our clients say
          </h2>
        </div>
        <div className={g.introCell}>
          <p className="max-w-[60ch] text-[16px] leading-[1.5] text-muted-65">
            Rated{" "}
            <a href={contra.href} target="_blank" rel="noopener noreferrer" className={introLink}>
              {ratingLabel("contra")}
            </a>{" "}
            from {contra.count} reviews and{" "}
            <a href={clutch.href} target="_blank" rel="noopener noreferrer" className={introLink}>
              {ratingLabel("clutch")}
            </a>{" "}
            from {clutch.count}. These are founders and operators we worked with directly, in
            their own words.
          </p>
        </div>
      </div>

      <div className={g.track}>
        <ReviewSlider
          count={shown.length}
          controlsClassName={g.controls}
          counterClassName={g.counter}
          arrowsClassName={g.arrows}
        >
          {shown.map((review, i) => {
            const left = i % 2 === 0;
            return (
              <li
                key={review.slug}
                className={`group/review flex w-full shrink-0 snap-start ${
                  left ? g.left : `${g.right} desk:snap-align-none`
                }`}
              >
                <figure className="flex w-full flex-col gap-6">
                  <div className="flex h-7 items-center justify-between gap-6">
                    <Wordmark review={review} />
                    <Source review={review} />
                  </div>
                  <blockquote className="text-pretty text-[16px] leading-[1.5] text-white desk:text-[20px] desk:leading-[1.4] desk:tracking-[-0.02em]">
                    “{review.quote}”
                  </blockquote>
                  {/* mt-auto: every reviewer sits on the track's bottom edge
                      whatever the quotes' lengths. */}
                  <Person review={review} className="mt-auto pt-2" />
                </figure>
              </li>
            );
          })}
          {shown.length % 2 === 1 && (
            <li
              className={`hidden shrink-0 flex-col justify-between gap-6 desk:flex desk:snap-align-none ${g.filler}`}
            >
              <p className="max-w-[24ch] text-[20px] leading-[1.4] tracking-[-0.02em] text-white/60">
                More reviews where they were posted, on Contra and Clutch.
              </p>
              <div className="flex gap-6">
                {[contra, clutch].map((source) => (
                  <a
                    key={source.name}
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={sourceLink}
                  >
                    {source.name}
                    <ArrowIcon size={12} />
                  </a>
                ))}
              </div>
            </li>
          )}
        </ReviewSlider>
      </div>
    </section>
  );
}
