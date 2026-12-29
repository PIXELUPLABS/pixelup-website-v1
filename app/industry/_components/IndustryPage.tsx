import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { ArrowIcon } from "@/components/ArrowIcon";
import { CallButton } from "@/components/CallButton";
import { CtaButtons } from "@/components/CtaButtons";
import { Footer } from "@/components/Footer";
import { TrustedStrip, type StripLogo } from "@/components/TrustedStrip";
import { CaseMediaSlot } from "@/components/case-study/CaseMedia";
import { HtmlEmbed } from "@/components/case-study/HtmlEmbed";
import { ScrollVideo } from "@/components/case-study/ScrollVideo";
import type { FaqItem } from "@/lib/case-studies";
import { plainAnswer } from "@/lib/faq";
import { reviewSources, type Testimonial } from "@/lib/testimonials";
import { ChapterBar, type Chapter } from "./ChapterBar";
import { HeroFrames, type HeroFrame } from "./HeroFrames";
import { Reveals } from "./Reveals";
import { sz, W } from "./sizes";
import { Slider } from "./Slider";

/**
 * The layout every industry page shares (/industry/developer-tools, /industry/
 * saas, /industry/ai, /industry/fintech). Each page.tsx passes its copy,
 * clients and frames as one Industry object; its copy comes from its own deck
 * in Growth/SEO-AEO/Article Writing Workspace/pipeline/drafts/, so change it
 * there first.
 *
 * Layout ("Chapters"): the 2026 case-study language (app/next,
 * components/next/case) rebuilt in Tailwind inside the site shell. Full
 * width on an 8-column grid that holds the Navbar's edges (Arjun,
 * 2026-12-18), no sidebar, and every rule runs to the page edge. Every block
 * starts on a column line. Two inner lines carry the page: column 4, where
 * each text-and-frame pair splits (3 | 5), and column 6, where the hero's
 * meta column, each answer line beside an H2 and the FAQ list start (5 | 3).
 *
 * - Hero: eyebrow, H1, subhead (no byline or dates: Arjun, 2026-12-18),
 *   the industry's client logo
 *   strip and the two CTAs, over one full-width frame that cross-fades two
 *   case-study frames (HeroFrames; the first is the page's one eager image)
 *   above a credit row naming the client on screen.
 * - Lede: the answer block, one <p>, first and last sentences at full
 *   strength.
 * - ChapterBar: sticks under the Navbar from chapter 01 to the end of <main>.
 *   Jump links by chapter name, the current one at full strength, over a
 *   hairline that fills with reading progress. From desk up there is one
 *   chapter per column (eight of each); a swipe rail below desk.
 * - Eight chapters, one per H2, in the order the agency pages that rank for
 *   "devtools design agency" use (structure library, 2026-12-15): why it is
 *   different, services, work, quotes, figures, process, FAQ, call. Each
 *   opens the same way: a number (a CSS counter, so it adds no words), the
 *   H2 at display size, then its answer line.
 *   01      A sticky text column (the head and the two-column table)
 *           beside a taller column of two frames.
 *   02      A slider of four wide landscape slides, one per thing we design,
 *           each linked to its case study (Slider: the four names and the
 *           buttons beside the heading, five columns a slide from desk up).
 *   03      One block per case-study client, all three the same way round:
 *           a row of text (name, descriptor and index over a 4:5 frame in
 *           columns 1-3; lines and link over a wide frame in columns 4-8),
 *           then the two frames at one height. All three lines share one size
 *           (Arjun, 2026-12-18).
 *   04      Two quotes side by side under the heading; three or more as a
 *           Slider, one to a view.
 *   05      Four figures: three counts, each over a tally of unit squares,
 *           and the money figure under three client logos.
 *   Band    One full-width frame between 05 and 06, outside both.
 *   06      A plate with no client image: one drawn week scale.
 *   07      A native <details> list: every answer is in the page, opens with
 *           no script, and a closed answer's links are out of the tab order.
 *   08      The closing question, its answer and the button as one sticky
 *           block beside a last frame.
 * - Below desk every sticky column dissolves and the order is heading,
 *   answer line, frames, the rest. Frames run to the screen edges. The DOM
 *   order is the reading order at every width.
 *
 * Images are stills, loops and HTML animations from live case studies, each
 * used once on a page, with its case study's alt text; a visible credit is the
 * client's name plus at most three words. Reveals.tsx lifts a curtain off
 * each frame as it arrives. The server HTML is the finished state: nothing
 * starts hidden, and under reduced motion nothing moves.
 */

// ---------------------------------------------------------------------------
// What a page supplies
// ---------------------------------------------------------------------------

/** One frame of client work. `sizes` overrides the slot's own default when a
    source's aspect needs a different width (sz and W, ./sizes). */
export type Shot = {
  src: string;
  alt: string;
  position?: string;
  zoom?: string;
  sizes?: string;
  embed?: string;
  video?: string;
};

export type IndustryStudy = {
  /** No `href` when the client has no live case study: the block then carries
      no link. */
  study: { name: string; descriptor: string; lines: string[]; href?: string };
  wide: Shot;
  tall: Shot;
};

/** Everything that differs between industry pages: copy, clients and frames.
    The layout, the timeline and the prices' home in the FAQ are shared. */
export type Industry = {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  eyebrow: string;
  h1: string;
  subhead: string;
  logosLabel: string;
  logos: StripLogo[];
  /** The first is the page's one LCP image. */
  heroFrames: HeroFrame[];
  /** The answer block: `open` and `close` at full strength. */
  lede: { open: string; middle: string; close?: string };
  why: {
    id: string;
    heading: string;
    answer: string;
    columns: [string, string];
    rows: [string, string][];
    /** One sourced line under the table: linked words, then the rest. */
    note?: { link: string; href: string; text: string };
    frames: (Shot & { href: string; credit: string; ratio?: string })[];
  };
  what: { heading: string; slides: (Shot & { title: string; tab: string; text: string; href: string })[] };
  work: { heading: string; studies: IndustryStudy[] };
  reviews: Testimonial[];
  /** Four figures. `units` is how many squares a count's tally draws; the
      money figure has none and names clients instead (fundedClients). */
  stats: { figure: string; text: string; units?: number }[];
  /** The answer line beside "How we know". */
  proof: string;
  band: Shot & { credit: string };
  faq: FaqItem[];
  close: {
    heading: string;
    frame: { src: string; alt: string; embed?: string; width: number; height: number; zoom?: string };
  };
};

const pageUrl = (page: Industry) => `https://www.pixeluplabs.com/industry/${page.slug}`;
const PRICES = "/faq#pricing-scope";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const steps = [
  {
    when: "Week 1",
    text: "Kickoff and a branding workshop with Daksh.",
  },
  { when: "Weeks 2–3", text: "Brand directions, then logo and identity." },
  {
    when: "Then",
    text: "The website, designed and built.",
  },
  { when: "After launch", text: "10 days of fixes on sites we build." },
];

/** The page's one schema block: FAQPage, carrying the page's own fields the
    way /faq's does (no separate WebPage schema; Organization and WebSite come
    from the root layout). `<` is escaped so no answer can close the tag. */
const faqSchema = (page: Industry) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${pageUrl(page)}/#webpage`,
  url: pageUrl(page),
  name: page.title,
  description: page.description,
  datePublished: page.published,
  dateModified: page.updated,
  isPartOf: { "@id": "https://www.pixeluplabs.com/#website" },
  about: { "@id": "https://www.pixeluplabs.com/#organization" },
  mainEntity: page.faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: plainAnswer(item.a) },
  })),
});

// ---------------------------------------------------------------------------
// Layout vocabulary
// ---------------------------------------------------------------------------

/** The chapter bar's short names, one per H2 section, in page order. */
const chaptersFor = (whyId: string): Chapter[] => [
  { id: whyId, name: "Why it's different" },
  { id: "what-we-design", name: "What we design" },
  { id: "work", name: "Work" },
  { id: "reviews", name: "Reviews" },
  { id: "how-we-know", name: "How we know" },
  { id: "timeline", name: "How it works" },
  { id: "faq", name: "FAQ" },
  { id: "book-a-call", name: "Book a call" },
];

// Type scale. Display sizes are fluid; everything else is 12, 16, 20 or 24.
const mono = "font-mono text-[12px] font-medium uppercase leading-[1.3] tracking-[0.04em]";
const label = `${mono} text-label-grey`;
const body = "text-pretty text-[16px] leading-[1.5] text-muted-65";
/** The first answer line under an H2: the second thing a skimmer reads. */
const lead =
  "text-balance text-[20px] leading-[1.3] tracking-[-0.02em] text-white desk:max-w-[620px] desk:text-[22px]";
/** The H1 only. */
const displayXl =
  "text-balance text-[clamp(40px,5.6vw,88px)] font-medium leading-[0.98] tracking-[-0.045em] text-white";
/** Every H2: the display element of its chapter. */
const display =
  "text-balance text-[clamp(30px,3.4vw,52px)] font-medium leading-[1.02] tracking-[-0.04em] text-white";
/** A case-study client's name: one step under the H2. */
const displaySm = "text-[clamp(26px,2.6vw,40px)] font-medium leading-[1.05] tracking-[-0.035em] text-white";
/** The answer block and the two client quotes. */
const lede =
  "text-pretty text-[20px] leading-[1.3] tracking-[-0.03em] text-white desk:text-[clamp(22px,1.95vw,30px)] desk:leading-[1.24]";
/** Prices and proof figures. */
const numeral =
  "whitespace-nowrap text-[clamp(52px,5.6vw,88px)] font-medium leading-[0.95] tracking-[-0.05em] text-white";
const h3 = "text-[20px] font-medium leading-[1.2] tracking-[-0.02em] text-white desk:text-[24px]";
const focusRing =
  "outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white";
/** Colour and opacity changes all run on the one curve. */
const ease = "duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)]";
const inlineLink = `text-white underline decoration-white/40 underline-offset-2 transition-colors ${ease} hover:decoration-white ${focusRing}`;
const arrowLink = `group inline-flex min-h-10 w-fit items-center gap-1.5 font-mono text-[12px] font-medium uppercase leading-none tracking-[0.04em] text-white transition-opacity ${ease} hover:opacity-70 ${focusRing}`;

/** Eight columns with a 20px gutter, one column below desk. */
const grid = "grid grid-cols-1 gap-x-5 desk:grid-cols-8";
/** Lets a block's hairlines run to the page edges while its content stays on
    the grid. */
const edge = "-mx-4 px-4 desk:-mx-5 desk:px-5";
/** A chapter: its top rule runs to the page edges, and it counts itself. */
const section =
  "-mx-4 scroll-mt-[104px] border-t-[0.5px] border-hairline px-4 py-10 [counter-increment:chapter] desk:-mx-5 desk:px-5 desk:py-14";
/** The chapter number, drawn by a CSS counter so it adds no words. */
const numbered =
  "before:font-mono before:text-[12px] before:font-medium before:leading-[1.3] before:tracking-[0.04em] before:text-label-grey before:content-[counter(chapter,decimal-leading-zero)]";
/** A plate's answer line sits right of its H2, level with the H2's first line
    (the chapter number above the H2 is 16px tall, with a 20px gap). */
const beside = "desk:col-span-3 desk:col-start-6 desk:pt-9";
/** The sticky block of a text column. Below desk it dissolves (display:
    contents) so its blocks can be ordered around the frames: head, frames,
    rest. 128px = Navbar 64 + chapter bar 40 + 24. */
const stickyText = "contents desk:sticky desk:top-[128px] desk:flex desk:flex-col desk:gap-8";
const mediaCol = "order-2 flex min-w-0 flex-col gap-3 desk:col-span-5 desk:row-start-1 desk:gap-4";

/** A frame of work. Reveals.tsx sets data-rv="hide" after mount on frames
    below the fold: the curtain then covers the frame and lifts when it
    arrives, while the image settles. The markup rests fully shown. */
const frame = "group/rv relative block overflow-hidden bg-white/[0.04]";
const curtain =
  "pointer-events-none absolute inset-0 origin-top scale-y-0 bg-base transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[rv=hide]/rv:scale-y-100 group-data-[rv=hide]/rv:duration-0 motion-reduce:hidden print:hidden";
const settle =
  "transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[rv=hide]/rv:scale-[1.06] motion-reduce:transition-none";
/** Below desk a frame runs to the screen edges. */
const bleedPhone = "max-desk:-mx-4";

/** Keeps every price and numeric range in a line of copy on one line. */
function nb(text: string): ReactNode[] {
  return text.split(/(\$[\d,]+(?:–\d+)?k?(?: a month)?|\d+–\d+|\d[\d.]*-week)/g).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** A mono link with the site's arrow, which moves 3px on hover or focus
    (`nudge` adds further triggers, such as a hovered frame nearby). Nothing
    moves under reduced motion. */
function ArrowLink({ href, nudge = "", children }: { href: string; nudge?: string; children: ReactNode }) {
  const content = (
    <>
      {children}
      <span
        className={`transition-transform duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] motion-safe:group-hover:translate-x-[3px] motion-safe:group-focus-visible:translate-x-[3px] motion-reduce:transition-none ${nudge}`}
      >
        <ArrowIcon size={12} />
      </span>
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} className={arrowLink}>
      {content}
    </Link>
  ) : (
    <a href={href} {...external} className={arrowLink}>
      {content}
    </a>
  );
}

/** A chapter's H2 at display size, under its number. */
function Heading({ id, className = "", children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <h2 id={`${id}-heading`} className={`${display} flex flex-col gap-4 desk:gap-5 ${numbered} ${className}`}>
      {children}
    </h2>
  );
}

/** A still from a live case study in a fixed frame. `ratio` sets the frame
    per breakpoint, `position` keeps the subject whole inside it, `zoom`
    enlarges a subject that sits small in its source (only empty ground is
    cropped), and `trim` hides a stray light line on the source's bottom edge.
    With `href` the frame is a link to its case study and the image zooms a
    little on hover; `skipTab` keeps a second link to the same page out of the
    tab order. `embed` lays an HTML animation over the still (its page fills
    the frame the way the still does, centred, with `?fit=cover`), and `video`
    a looping video the same way (it plays while in view; under reduced
    motion it rests on its last frame); the two zoom and settle together. */
function Frame({
  src,
  alt,
  ratio,
  sizes,
  position = "",
  zoom = "",
  trim = false,
  bleed = true,
  href,
  skipTab = false,
  embed,
  video,
  className = "",
}: {
  src: string;
  alt: string;
  ratio: string;
  sizes: string;
  position?: string;
  zoom?: string;
  trim?: boolean;
  bleed?: boolean;
  href?: string;
  skipTab?: boolean;
  embed?: string;
  video?: string;
  className?: string;
}) {
  const classes = `${frame} ${ratio} ${bleed ? bleedPhone : ""} ${className}`;
  const move = `${settle} ${href ? "motion-safe:group-hover/rv:scale-[1.03] motion-safe:group-focus-visible/rv:scale-[1.03]" : ""}`;
  const still = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={`object-cover ${position} ${embed || video ? "" : move}`}
    />
  );
  const content = (
    <>
      <span className={`absolute inset-x-0 top-0 block ${trim ? "-bottom-1" : "bottom-0"} ${zoom}`}>
        {embed || video ? (
          <span className={`absolute inset-0 block ${move}`}>
            {still}
            {embed && <HtmlEmbed src={embed} title={alt} />}
            {video && (
              <span aria-hidden="true" className="absolute inset-0 block">
                <ScrollVideo
                  media={{ type: "video", src: video, poster: src }}
                  className={`h-full w-full object-cover ${position}`}
                  loop
                />
              </span>
            )}
          </span>
        ) : (
          still
        )}
      </span>
      <span aria-hidden="true" className={curtain} />
    </>
  );
  return href ? (
    <Link href={href} data-rv="" tabIndex={skipTab ? -1 : undefined} className={`${classes} ${focusRing}`}>
      {content}
    </Link>
  ) : (
    <div data-rv="" className={classes}>
      {content}
    </div>
  );
}

/** A frame at its image's native aspect, with an HTML animation over the still
    when the shot has one. */
function Motion({
  src,
  alt,
  embed,
  width,
  height,
  sizes,
  zoom = "",
}: {
  src: string;
  alt: string;
  embed?: string;
  width: number;
  height: number;
  sizes: string;
  /** Enlarges the image to crop stray marks off its source's edges. */
  zoom?: string;
}) {
  return (
    <div data-rv="" className={`${frame} ${bleedPhone}`}>
      <div className={zoom}>
        <CaseMediaSlot
          slot={{ media: { type: "image", src }, alt, intrinsicSize: { width, height }, embed }}
          aspect=""
          sizes={sizes}
        />
      </div>
      <span aria-hidden="true" className={curtain} />
    </div>
  );
}

/** The one metadata row under a frame: the client and what the frame shows. */
function Credit({ className = "", children }: { className?: string; children: ReactNode }) {
  return <figcaption className={`${label} pt-2.5 ${className}`}>{children}</figcaption>;
}

/** A credit that links to its case study, with a 40px tap target that does
    not change the row's height. */
const creditLink = `relative -my-3 inline-flex min-h-10 items-center transition-colors ${ease} hover:text-white ${focusRing}`;

// ---------------------------------------------------------------------------
// The drawn week scale ("How it works"): ten units, eight of them weeks
// ---------------------------------------------------------------------------

const UNITS = 10;
const unit = (n: number) => `${(n / UNITS) * 100}%`;

const barKind = {
  /** A fixed span. */
  solid: "bg-white",
  /** A step inside the project. */
  step: "bg-white/40",
  /** The spread between the shortest and longest project. */
  range: "border-[0.5px] border-l-0 border-white/40",
  /** After launch: not part of the project's weeks. */
  after: "border-[0.5px] border-dashed border-white/60",
};

/** The range's hatch: one drawn diagonal, tiled (a 10px SVG, not a gradient). */
const HATCH = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10'><path d='M-1 1l2-2M0 10l10-10M9 11l2-2' stroke='white' stroke-opacity='.4'/></svg>",
)}")`;

/** The scale plays once as it arrives (Reveals.tsx sets data-draw="hide"
    after mount on a chart below the fold, then "show" once a third of it is
    on screen). Each bar grows from its left edge (scale, so it runs on the
    compositor) with the page's ease-out, row by row from the top, ROW_MS
    apart. A hatched range or the after-launch box starts LATER_MS after its
    row, as the solid bar before it lands, and grows faster. The markup rests
    drawn: nothing is hidden with JavaScript off or under reduced motion. */
const ROW_MS = 70;
const LATER_MS = 450;
const grow =
  "origin-left scale-x-100 [transition:scale_var(--d)_cubic-bezier(0.16,1,0.3,1)_var(--w)] group-data-[draw=hide]/draw:scale-x-0 group-data-[draw=hide]/draw:[transition:none] motion-reduce:[transition:none]";

function Bar({
  from,
  to,
  kind,
  row,
}: {
  from: number;
  to: number;
  kind: keyof typeof barKind;
  /** The bar's row on the scale, from 0 at the top; sets when it grows. */
  row: number;
}) {
  const later = kind === "range" || kind === "after";
  return (
    <span
      aria-hidden="true"
      className={`absolute top-1/2 h-5 -translate-y-1/2 desk:h-6 ${barKind[kind]} ${grow}`}
      style={
        {
          left: unit(from),
          width: unit(to - from),
          backgroundImage: kind === "range" ? HATCH : undefined,
          "--w": `${row * ROW_MS + (later ? LATER_MS : 0)}ms`,
          "--d": later ? "600ms" : "900ms",
        } as CSSProperties
      }
    />
  );
}

/** One row's track: the week lines, then its bars. `ticks` numbers the weeks. */
function Track({ children, ticks = false }: { children?: ReactNode; ticks?: boolean }) {
  return (
    <div className={`relative desk:col-span-5 ${ticks ? "h-8" : "h-9 desk:h-auto desk:min-h-16"}`}>
      <div aria-hidden="true" className="absolute inset-0 grid grid-cols-10">
        {Array.from({ length: UNITS }, (_, i) => (
          <span
            key={i}
            data-n={i < 8 ? i + 1 : undefined}
            className={`border-l-[0.5px] border-hairline ${
              ticks ? `${label} flex items-center pl-1.5 before:content-[attr(data-n)] desk:pl-2` : ""
            }`}
          />
        ))}
      </div>
      {children}
    </div>
  );
}

const scaleRow = `${grid} border-t-[0.5px] border-hairline px-4 desk:px-5`;
/** A total's name and length, drawn (the answer line above says both). */
const scaleLabel = `${label} flex items-center justify-between pt-3 after:text-white desk:col-span-3 desk:pt-0`;

/** Where each step sits on the week scale (units are weeks; the 10 days of
    fixes follow the latest launch, week 8). */
const stepBars = [
  { from: 0, to: 1, kind: "step" },
  { from: 1, to: 3, kind: "step" },
  { from: 3, to: 6, kind: "step" },
  { from: 8, to: 9.43, kind: "after" },
] as const;

/** "How we know" as unit squares: one per hire or client (each stat's
    `units`). From desk up a row holds 13 (so the 13 YC clients are one
    row), or 12 where the column is narrower than that. Below desk: the first
    two figures share a row; the third (13) has a row with its tally on one
    line beside the figure; the last ($375M+) has a row under three client logos. */
const tallyCell = [
  "max-desk:-ml-4 max-desk:pl-4 max-desk:pr-2.5",
  "max-desk:-mr-4 max-desk:pl-2.5 max-desk:pr-4",
  "max-desk:col-span-2 max-desk:-mx-4 max-desk:flex-row-reverse max-desk:items-start max-desk:justify-between max-desk:px-4",
  "max-desk:col-span-2 max-desk:-mx-4 max-desk:px-4",
];
const tallyWidth = ["w-[156px]", "w-[156px]", "w-[204px] max-desk:mt-7"];

/** Three clients whose announced rounds are the largest part of the $375M+
    (proof-bank patch 2026-12-17). They stand where the counts have squares:
    a square per $10M read as a count. */
const fundedClients = [
  { src: "/media/logos/clients/reducto.svg", alt: "Reducto", width: 103, height: 18, heightClass: "h-[14px]" },
  { src: "/media/logos/bland.svg", alt: "Bland", width: 76, height: 22, heightClass: "h-[18px]" },
  { src: "/media/logos/clients/greptile.svg", alt: "Greptile", width: 256, height: 62, heightClass: "h-[18px]" },
];

function Tally({ total, className = "" }: { total: number; className?: string }) {
  return (
    <div
      data-media="tally"
      aria-hidden="true"
      className={`flex flex-wrap-reverse gap-1 ${className} max-w-full desk:w-[282px]`}
    >
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="h-3 w-3 bg-white desk:h-[18px] desk:w-[18px]" />
      ))}
    </div>
  );
}

/** A running index for the clients in the work chapter (a CSS counter, so it
    adds no words). */
const plate = "text-white/50 [counter-increment:plate] before:content-[counter(plate,decimal-leading-zero)]";

/** One case-study client inside the work chapter, the same way round
    for every client: a row of text (the name, descriptor and index over
    columns 1-3, the lines and link over columns 4-8), then the 4:5 frame in
    columns 1-3 beside the wide frame in columns 4-8. The 4:5 frame sets the
    row's height and the wide frame fills it, so posters are never cut. One
    client fits one screen. Both frames link to the case study when there is
    one (the 4:5 one is out of the tab order), and hovering either moves the
    text link's arrow. Below desk: name, lines, the wide frame, then the 4:5 one. */
function Study({
  study,
  wide,
  tall,
}: {
  study: IndustryStudy["study"];
  wide: Shot;
  tall: Shot;
}) {
  return (
    <article
      className={`${grid} group/study -mx-4 gap-y-3 border-t-[0.5px] border-hairline px-4 pb-6 pt-6 desk:-mx-5 desk:gap-y-5 desk:px-5 desk:pb-8 desk:pt-6`}
    >
      <div className="flex items-start justify-between gap-4 desk:col-span-3">
        <div className="flex flex-col gap-2">
          <h3 className={displaySm}>{study.name}</h3>
          <p className={label}>{study.descriptor}</p>
        </div>
        <span aria-hidden="true" className={`${mono} ${plate} max-desk:hidden desk:pt-2`} />
      </div>
      <div className="flex flex-col gap-2 pb-3 pt-1 desk:col-span-5 desk:col-start-4 desk:pb-1">
        {study.lines.map((line, i) => (
          <p key={line} className={i > 0 ? `${body} desk:max-w-[520px]` : lead}>
            {line}
          </p>
        ))}
        {study.href && (
          <ArrowLink
            href={study.href}
            nudge="motion-safe:group-has-[a[data-rv]:hover]/study:translate-x-[3px]"
          >{`${study.name} case study`}</ArrowLink>
        )}
      </div>
      <Frame
        src={wide.src}
        alt={wide.alt}
        href={study.href}
        ratio="aspect-[3/2] desk:aspect-auto"
        position={wide.position}
        zoom={wide.zoom}
        sizes={wide.sizes ?? sz("80vw", "120vw")}
        embed={wide.embed}
        video={wide.video}
        className="desk:col-span-5 desk:col-start-4 desk:row-start-2"
      />
      <Frame
        src={tall.src}
        alt={tall.alt}
        href={study.href}
        skipTab
        ratio="aspect-[4/5]"
        position={tall.position}
        zoom={tall.zoom}
        sizes={tall.sizes ?? sz("84vw", "222vw")}
        className="desk:col-span-3 desk:col-start-1 desk:row-start-2"
      />
    </article>
  );
}

/** A FAQ answer's inline `[label](href)` links, as on the site's own FAQ. */
function renderAnswer(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!link) return <Fragment key={i}>{part}</Fragment>;
    return (
      <Link key={i} href={link[2]} className={inlineLink}>
        {link[1]}
      </Link>
    );
  });
}

/** Where a quote was published, or nothing: quotes our case studies carry from
    private channels have no public page to link. Its padding hangs past the
    column on the right; `inset` keeps it inside, for a slide, where the
    overhang would stay clickable at the row's edge after the slide has gone. */
function ReviewSourceLink({ review, inset = false }: { review: Testimonial; inset?: boolean }) {
  const source = review.sourceLink ?? (review.source ? reviewSources[review.source] : null);
  if (!source) return null;
  return (
    <a
      href={source.href}
      {...external}
      className={`${mono} ${inset ? "pl-3" : "-mr-3 px-3"} flex min-h-10 min-w-10 items-center justify-end gap-1.5 text-white/60 transition-colors ${ease} hover:text-white ${focusRing}`}
    >
      {source.name}
      <ArrowIcon size={10} />
    </a>
  );
}

/** Stands in for a reviewer with no photo, as in ClientReviews. */
const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

function ReviewLogo({ review }: { review: Testimonial }) {
  if (!review.logo) return null;
  return (
    <Image
      src={review.logo.src}
      alt={`${review.company} logo`}
      width={review.logo.width}
      height={review.logo.height}
      className="h-5 w-auto brightness-0 invert"
    />
  );
}

/** Photo (or initials), name and role. */
function Reviewer({ review }: { review: Testimonial }) {
  return (
    <>
      {review.photo ? (
        <Image
          src={review.photo}
          alt={`${review.name}, ${review.role} of ${review.company}`}
          width={48}
          height={48}
          sizes="48px"
          className="h-12 w-12 rounded-full object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[0.5px] border-hairline bg-white/[0.04] font-mono text-[14px] uppercase text-white/60"
        >
          {initials(review.name)}
        </span>
      )}
      <span className="flex flex-col text-[16px] leading-[1.3]">
        <span className="text-white">{review.name}</span>
        <span className="text-white/60">
          {review.role}, {review.company}
        </span>
      </span>
    </>
  );
}

/** One review filling the Slider's view. From desk up the quote takes the
    page grid's columns 1-5 and the logo, source and reviewer columns 6-8,
    under the slider's names and buttons. Below desk they stack, and a 4px
    margin joins the slider's 12px gap to fill its 16px edge, or the next quote
    would show at the side. A margin, not a wider slide: a slide wider than the
    row can come to rest anywhere in the difference. */
function ReviewSlide({ review }: { review: Testimonial }) {
  return (
    <li className="w-full shrink-0 snap-start max-desk:not-last:mr-1">
      <figure className="flex h-full flex-col gap-5 desk:grid desk:grid-cols-8 desk:gap-x-5">
        <blockquote className="text-pretty text-[24px] leading-[1.25] tracking-[-0.03em] text-white max-desk:order-2 desk:col-span-5 desk:pr-10 desk:text-[clamp(28px,2.8vw,44px)] desk:leading-[1.16]">
          &ldquo;{review.quote}&rdquo;
        </blockquote>
        <figcaption className="contents desk:col-span-3 desk:flex desk:flex-col desk:justify-between desk:gap-10">
          <div className="flex min-h-10 items-center justify-between gap-4 max-desk:order-1">
            <ReviewLogo review={review} />
            <ReviewSourceLink review={review} inset />
          </div>
          <div className="flex items-center gap-3 max-desk:order-3">
            <Reviewer review={review} />
          </div>
        </figcaption>
      </figure>
    </li>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export function IndustryPage({ page }: { page: Industry }) {
  const chapters = chaptersFor(page.why.id);
  return (
    <div className="relative flex flex-col px-4 [counter-reset:chapter_plate] desk:px-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(page)).replace(/</g, "\\u003c"),
        }}
      />
      <Reveals />

      <main className="flex min-w-0 flex-col">
        {/* Hero. From desk up: the H1 top left and the meta column (subhead,
            logo strip, CTAs) on the right, so the first screen is one tight
            block over the frame. Below desk: H1, subhead, strip, then the two
            CTAs side by side (they stack again if a label would wrap). */}
        <header
          id="top"
          className={`${grid} scroll-mt-28 gap-y-5 pb-6 pt-7 desk:gap-y-4 desk:pb-5 desk:pt-10`}
        >
          <div className="order-1 flex flex-col gap-4 desk:order-none desk:col-span-5 desk:row-start-1 desk:gap-5">
            <p className={`fade-up ${label}`}>{page.eyebrow}</p>
            <h1 className={`fade-up ${displayXl} [animation-delay:50ms]`}>
              {page.h1}
            </h1>
          </div>
          <div className="contents desk:col-span-3 desk:col-start-6 desk:row-span-2 desk:row-start-1 desk:flex desk:flex-col desk:justify-between desk:gap-6">
            <p className={`fade-up order-2 ${lead} [animation-delay:100ms] desk:order-none desk:pt-8`}>
              {page.subhead}
            </p>
            <div className="contents desk:flex desk:flex-col desk:gap-5">
              <div className="fade-up order-4 [animation-delay:200ms] desk:order-none">
                <TrustedStrip label={page.logosLabel} logos={page.logos} />
              </div>
              <div className="fade-up order-5 [animation-delay:250ms] desk:order-none max-desk:[&>div]:flex-row max-desk:[&>div]:flex-wrap max-desk:[&>div]:gap-2 max-desk:[&_a]:w-auto max-desk:[&_a]:min-w-max max-desk:[&_a]:flex-1">
                <CtaButtons />
              </div>
            </div>
          </div>
        </header>

        <div className="fade-up [animation-delay:150ms]">
          <HeroFrames
            frames={page.heroFrames}
            sizes={sz(W.full, "170vw")}
            className={`aspect-[576/548] desk:aspect-video ${bleedPhone}`}
          />
        </div>

        {/* The answer block, as the lede: one paragraph, its first and last
            sentences at full strength. */}
        <div className={`${grid} gap-y-4 pb-8 pt-8 desk:items-end desk:py-10`}>
          <p className="text-pretty text-[17px] leading-[1.45] tracking-[-0.01em] text-white desk:col-span-4 desk:text-[22px] desk:leading-[1.3] desk:tracking-[-0.02em]">
            {page.lede.open} <span className="text-muted-65">{page.lede.middle}</span>
            {page.lede.close && ` ${page.lede.close}`}
          </p>
          <div className="desk:col-span-3 desk:col-start-6">
            <ArrowLink href={PRICES}>See our prices</ArrowLink>
          </div>
        </div>

        {/* Sticks under the Navbar from here to the end of the last chapter. */}
        <ChapterBar chapters={chapters} />

        {/* 01: text left, frames right. The head and the table stick beside
            the two frames. Below desk: head, frames, table. */}
        <section
          id={page.why.id}
          aria-labelledby={`${page.why.id}-heading`}
          className={section}
        >
          <div className={`${grid} gap-y-7`}>
            <div className="contents desk:col-span-3 desk:col-start-1 desk:row-start-1 desk:block">
              <div className={stickyText}>
                <div className="order-1 flex flex-col gap-4 desk:gap-5">
                  <Heading id={page.why.id}>{page.why.heading}</Heading>
                  <p className={lead}>{page.why.answer}</p>
                </div>
                <table
                  aria-labelledby={`${page.why.id}-heading`}
                  className="order-3 w-full border-collapse text-left max-desk:mt-5 max-desk:table-fixed max-desk:border-t-[0.5px] max-desk:border-hairline"
                >
                  <thead>
                    <tr className="border-b-[0.5px] border-hairline">
                      <th
                        scope="col"
                        className={`${label} w-[57%] pb-3 pr-2 align-bottom max-desk:pt-3 desk:w-1/2 desk:pr-4`}
                      >
                        {page.why.columns[0]}
                      </th>
                      <th
                        scope="col"
                        className={`${label} w-[43%] border-l-[0.5px] border-hairline pb-3 pl-4 align-bottom max-desk:pt-3 desk:w-1/2`}
                      >
                        {page.why.columns[1]}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {page.why.rows.map(([user, buyer]) => (
                      <tr key={user} className="border-b-[0.5px] border-hairline">
                        <td className="py-3 pr-2 align-top text-[16px] leading-[1.4] text-white desk:pr-4">
                          {user}
                        </td>
                        <td className="border-l-[0.5px] border-hairline py-3 pl-4 align-top text-[16px] leading-[1.4] text-white">
                          {buyer}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {page.why.note && (
                  <p className={`${body} order-4`}>
                    <a href={page.why.note.href} {...external} className={inlineLink}>
                      {page.why.note.link}
                    </a>{" "}
                    {page.why.note.text}
                  </p>
                )}
              </div>
            </div>
            <div className={`${mediaCol} desk:col-start-4`}>
              {page.why.frames.map((shot) => (
                <figure key={shot.src}>
                  <Frame
                    src={shot.src}
                    alt={shot.alt}
                    href={shot.href}
                    ratio={shot.ratio ?? "aspect-[1160/696] desk:aspect-video"}
                    position={shot.position}
                    sizes={shot.sizes ?? sz("calc(81.3vw - 43px)", "130vw")}
                  />
                  <Credit>
                    <Link href={shot.href} className={creditLink}>
                      {shot.credit}
                    </Link>
                  </Credit>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 02: the heading with the slider's four names and buttons beside it,
            then the four things as wide slides that scroll sideways (Slider),
            each frame over its name and line, one client each, no credit row
            (Arjun, 2026-12-17). No scope line (Arjun, 2026-12-18). */}
        <section id="what-we-design" aria-labelledby="what-we-design-heading" className={section}>
          <Slider
            label="What we design, four slides"
            tabs={page.what.slides.map((item) => item.tab)}
            head={
              <div className="desk:col-span-5">
                <Heading id="what-we-design">{page.what.heading}</Heading>
              </div>
            }
          >
            {page.what.slides.map((item) => (
              <li key={item.title} className="w-[86%] shrink-0 snap-start desk:w-[calc(62.5%-7.5px)]">
                <Frame
                  src={item.src}
                  alt={item.alt}
                  href={item.href}
                  video={item.video}
                  ratio="aspect-[4/3] desk:aspect-video"
                  position={item.position}
                  sizes={sz(W.five, "86vw")}
                  bleed={false}
                />
                <div className="flex flex-col gap-1.5 pt-4 desk:pt-5">
                  <h3 className={h3}>{item.title}</h3>
                  <p className={`${body} desk:max-w-[520px]`}>{item.text}</p>
                </div>
              </li>
            ))}
          </Slider>
        </section>

        {/* 03: one screen per case-study client. */}
        <section id="work" aria-labelledby="work-heading" className={`${section} pb-0 desk:pb-0`}>
          <div className={`${grid} gap-y-5 pb-6 desk:pb-10`}>
            <Heading id="work" className="desk:col-span-5">
              {page.work.heading}
            </Heading>
          </div>

          {page.work.studies.map((item) => (
            <Study key={item.study.name} {...item} />
          ))}
          <div className={`${edge} flex flex-wrap gap-x-8 border-t-[0.5px] border-hairline py-3`}>
            <ArrowLink href="/case-studies">All case studies</ArrowLink>
            <ArrowLink href="/clients">All clients</ArrowLink>
          </div>
        </section>

        {/* 04: the quotes directly under the heading. Two stand side by side,
            each under the reviewer's logo; three or more become the same
            slider as "What we design", one review to a view (Arjun,
            2026-12-29). */}
        <section id="reviews" aria-labelledby="reviews-heading" className={section}>
          {page.reviews.length > 2 ? (
            <Slider
              label="Client reviews"
              tabs={page.reviews.map((review) => review.company ?? review.name)}
              head={
                <div className="desk:col-span-5">
                  <Heading id="reviews">What our clients say</Heading>
                </div>
              }
            >
              {page.reviews.map((review) => (
                <ReviewSlide key={review.slug} review={review} />
              ))}
            </Slider>
          ) : (
            <>
              <Heading id="reviews">What our clients say</Heading>
              <ul className="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 desk:mt-10 desk:grid-cols-2">
                {page.reviews.map((review) => (
                  <li key={review.slug} className="flex flex-col gap-4 desk:gap-5">
                    <div className="flex min-h-10 items-center justify-between gap-4">
                      <ReviewLogo review={review} />
                      <ReviewSourceLink review={review} />
                    </div>
                    <figure className="flex flex-1 flex-col gap-4 desk:gap-5">
                      <blockquote className={`${lede} desk:pr-10`}>&ldquo;{review.quote}&rdquo;</blockquote>
                      <figcaption className="flex items-center gap-3">
                        <Reviewer review={review} />
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        {/* 05: a plate of figures, each over its own tally of unit squares.
            The grid ends on the next chapter's rule. */}
        <section
          id="how-we-know"
          aria-labelledby="how-we-know-heading"
          className={`${section} pb-0 desk:pb-0`}
        >
          <div className={`${grid} gap-y-5`}>
            <Heading id="how-we-know" className="desk:col-span-5">
              How we know
            </Heading>
            <p className={`${lead} ${beside}`}>{page.proof}</p>
          </div>
          <ul
            className={`${edge} mt-8 grid grid-cols-2 border-hairline desk:mt-10 desk:grid-cols-8 desk:gap-x-5 desk:border-t-[0.5px]`}
          >
            {page.stats.map((stat, i) => (
              <li
                key={stat.figure}
                className={`relative flex flex-col justify-end gap-4 border-t-[0.5px] border-hairline py-5 ${tallyCell[i]} desk:col-span-2 desk:border-t-0 desk:py-8 desk:before:absolute desk:before:inset-y-0 desk:before:-left-2.5 desk:before:border-l-[0.5px] desk:before:border-hairline desk:first:before:hidden`}
              >
                {stat.units ? (
                  <Tally total={stat.units} className={tallyWidth[i]} />
                ) : (
                  <p className="flex flex-wrap items-center gap-x-5 gap-y-3">
                    {fundedClients.map((logo) => (
                      <Image
                        key={logo.alt}
                        src={logo.src}
                        alt={logo.alt}
                        width={logo.width}
                        height={logo.height}
                        className={`${logo.heightClass} w-auto brightness-0 invert`}
                      />
                    ))}
                  </p>
                )}
                <p className="flex flex-col gap-3 desk:min-h-[136px]">
                  <span className={`${numeral} max-desk:text-[44px]`}>{stat.figure}</span>{" "}
                  <span className={`${body} max-w-[36ch] ${i < 2 ? "max-desk:min-h-12" : ""}`}>{stat.text}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* A band of work between two plates, outside both sections, between
            two hairlines: one frame across all eight columns, from a client
            pictured nowhere else on the page. */}
        <figure className={`${edge} border-t-[0.5px] border-hairline pb-4 desk:py-5`}>
          <Frame
            src={page.band.src}
            alt={page.band.alt}
            ratio="aspect-square desk:aspect-[2/1]"
            position={page.band.position}
            sizes={page.band.sizes ?? sz(W.full, "170vw")}
          />
          <Credit>{page.band.credit}</Credit>
        </figure>

        {/* 06: a plate. Its visual is drawn: one week scale, from the deck's
            own numbers (2–4 weeks, 6–8 weeks, the 7.6-week median, 10 days).
            The scale ends on the next chapter's rule, so its week lines run
            into it. */}
        <section id="timeline" aria-labelledby="timeline-heading" className={`${section} pb-0 desk:pb-0`}>
          <div className={`${grid} gap-y-5`}>
            <Heading id="timeline" className="desk:col-span-5">
              How it works, and how long it takes
            </Heading>
            <p className={`${lead} ${beside}`}>
              {nb(
                "A PIXELUP LABS Brand Sprint takes 2–4 weeks. Brand and website take 6–8 weeks, with a 7.6-week median across seven projects.",
              )}
            </p>
          </div>
          <div data-media="week-scale" data-draw="" className="group/draw -mx-4 mt-8 desk:-mx-5 desk:mt-10">
            <div className={`${grid} px-4 desk:px-5`}>
              <div className="max-desk:hidden desk:col-span-3" />
              <Track ticks />
            </div>
            <div
              role="img"
              aria-label="Week scale: a Brand Sprint takes 2 to 4 weeks; brand and website take 6 to 8 weeks, with a 7.6-week median."
            >
              <div className={scaleRow}>
                <div
                  className={`${scaleLabel} before:content-['Brand_Sprint'] after:content-['2–4_weeks']`}
                />
                <Track>
                  <Bar from={0} to={2} kind="solid" row={0} />
                  <Bar from={2} to={4} kind="range" row={0} />
                </Track>
              </div>
              <div className={scaleRow}>
                <div
                  className={`${scaleLabel} before:content-['Brand_+_website'] after:content-['6–8_weeks']`}
                />
                <Track>
                  <Bar from={0} to={6} kind="solid" row={1} />
                  <Bar from={6} to={8} kind="range" row={1} />
                  {/* The median fades in as its row's range grows past it. */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 border-l border-white [transition:opacity_400ms_cubic-bezier(.165,.84,.44,1)_800ms] group-data-[draw=hide]/draw:opacity-0 group-data-[draw=hide]/draw:[transition:none] motion-reduce:[transition:none]`}
                    style={{ left: unit(7.6) }}
                  />
                  <span
                    aria-hidden="true"
                    className={`${mono} absolute top-1/2 -translate-y-1/2 whitespace-nowrap pl-2 text-white before:content-['7.6_median'] max-desk:text-[11px] max-desk:tracking-normal [transition:opacity_400ms_cubic-bezier(.165,.84,.44,1)_800ms] group-data-[draw=hide]/draw:opacity-0 group-data-[draw=hide]/draw:[transition:none] motion-reduce:[transition:none]`}
                    style={{ left: unit(8) }}
                  />
                </Track>
              </div>
            </div>
            <ol>
              {steps.map((step, i) => (
                <li key={step.when} className="contents">
                  <div className={scaleRow}>
                    <div className="flex flex-col gap-1 pt-3 desk:col-span-3 desk:grid desk:grid-cols-3 desk:items-center desk:gap-x-5 desk:py-4">
                      <span className={`${label} whitespace-nowrap`}>{step.when}</span>
                      <p className="text-[16px] leading-[1.4] text-white desk:col-span-2">{step.text}</p>
                    </div>
                    <Track>
                      <Bar {...stepBars[i]} row={i + 2} />
                      {i === 2 && <Bar from={6} to={8} kind="range" row={i + 2} />}
                    </Track>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 07: a native disclosure list, so every answer is in the page and
            opens with no script, a closed answer's links are out of the tab
            order, and nothing animates. One open at a time (`name`). */}
        <section id="faq" aria-labelledby="faq-heading" className={section}>
          <div className={`${grid} gap-y-6`}>
            <Heading id="faq" className="desk:col-span-5">
              FAQ
            </Heading>
            <div className="desk:col-span-3 desk:col-start-6 desk:pt-7">
              {page.faq.map((item) => (
                <details
                  key={item.q}
                  name={`${page.slug}-faq`}
                  className="group border-t-[0.5px] border-hairline first:border-t-0"
                >
                  <summary
                    className={`flex cursor-pointer list-none items-center justify-between gap-4 py-3 transition-opacity ${ease} hover:opacity-70 group-first:pt-0 [&::-webkit-details-marker]:hidden ${focusRing}`}
                  >
                    <h3 className="text-balance text-[16px] leading-[1.5] text-white">{item.q}</h3>
                    <span
                      aria-hidden="true"
                      className="relative h-4.5 w-8 shrink-0 bg-white/25 before:absolute before:left-1/2 before:top-1/2 before:h-[1.5px] before:w-3 before:-translate-x-1/2 before:-translate-y-1/2 before:bg-white after:absolute after:left-1/2 after:top-1/2 after:h-3 after:w-[1.5px] after:-translate-x-1/2 after:-translate-y-1/2 after:bg-white group-open:bg-accent group-open:after:hidden"
                    />
                  </summary>
                  <p className="max-w-[488px] text-pretty pb-4 text-[16px] leading-[1.5] text-white/60">
                    {renderAnswer(item.a)}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 08: the closing question, its answer and the button as one block
            that sticks beside one last frame of work. */}
        <section id="book-a-call" aria-labelledby="book-a-call-heading" className={section}>
          <div className={`${grid} gap-y-8`}>
            <div className="desk:col-span-3 desk:row-start-1">
              <div className="flex flex-col gap-6 desk:sticky desk:top-[128px]">
                <Heading id="book-a-call">{page.close.heading}</Heading>
                <p className={lead}>
                  Book a call with Daksh. You&apos;ll know what to fix first, and whether we&apos;re the right
                  team.
                </p>
                <div className="flex flex-col gap-2">
                  <CallButton />
                  <ArrowLink href={PRICES}>See our prices</ArrowLink>
                </div>
              </div>
            </div>
            <div className="min-w-0 desk:col-span-5 desk:col-start-4 desk:row-start-1">
              <Motion {...page.close.frame} sizes={sz(W.five)} />
            </div>
          </div>
        </section>
      </main>

      <div className="-mx-4 desk:-mx-5">
        <Footer />
      </div>
    </div>
  );
}
