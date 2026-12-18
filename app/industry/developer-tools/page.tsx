import type { Metadata } from "next";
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
import { withOpenGraph } from "@/lib/open-graph";
import { siteUpdated } from "@/lib/site-dates";
import { reviewSources, testimonials, type Testimonial } from "@/lib/testimonials";
import { ChapterBar, type Chapter } from "./_components/ChapterBar";
import { HeroFrames, type HeroFrame } from "./_components/HeroFrames";
import { Reveals } from "./_components/Reveals";
import { Slider } from "./_components/Slider";

/**
 * /industry/developer-tools: the developer tools industry page (moved from
 * /for-devtools before it went live, 2026-12-18).
 * Copy deck: Growth/SEO-AEO/Article Writing Workspace/pipeline/drafts/
 * developer-tools-industry-page.md. Every line of copy, price and claim
 * comes from that deck through the data below; change it there first.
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
 *   the developer tools logo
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
 *   01      A sticky text column (the head and the developer/buyer table)
 *           beside a taller column of two frames.
 *   02      A slider of four wide landscape slides, one per thing we design,
 *           each linked to its case study (Slider: count and buttons beside
 *           the heading, five columns a slide from desk up).
 *   03      One block per case-study client, all three the same way round:
 *           a row of text (name, descriptor and index over a 4:5 frame in
 *           columns 1-3; lines and link over a wide frame in columns 4-8),
 *           then the two frames at one height. Greptile's wide frame is its
 *           logo construction animation. All three lines share one size
 *           (Arjun, 2026-12-18).
 *   04      The two quotes side by side under the heading.
 *   05      Four figures, each over a tally of unit squares.
 *   Band    Two frames between 05 and 06, outside both (a swipe rail below
 *           desk).
 *   06      A plate with no client image: one drawn week scale.
 *   07      A native <details> list: every answer is in the page, opens with
 *           no script, and a closed answer's links are out of the tab order.
 *   08      The closing question, its answer and the button as one sticky
 *           block beside a last frame.
 * - Below desk every sticky column dissolves and the order is heading,
 *   answer line, frames, the rest. Frames run to the screen edges. The DOM
 *   order is the reading order at every width.
 *
 * Images are stills and HTML animations from the three live case studies,
 * each used once, with its case study's alt text; a visible credit is the
 * client's name plus at most three words. Reveals.tsx lifts a curtain off
 * each frame as it arrives. The server HTML is the finished state: nothing
 * starts hidden, and under reduced motion nothing moves.
 */

const PAGE_PATH = "/industry/developer-tools";
const PAGE_URL = `https://www.pixeluplabs.com${PAGE_PATH}`;
const PUBLISHED = "2026-12-15";
const CONTRA_SERVICES = "https://contra.com/daksh_aswal_dt5tfn27/services";

const title = "Devtools Design Agency: Brand, Site, Product | PIXELUP LABS";
const description =
  "PIXELUP LABS designs brand, site and product UI for funded B2B startups, seed to Series C, devtools teams like Greptile included. Brand Sprints from $15k.";

const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PAGE_PATH },
};

export const generateMetadata = withOpenGraph(metadata, PAGE_PATH);

// ---------------------------------------------------------------------------
// Copy and data
// ---------------------------------------------------------------------------

/** The six developer tools clients, as on /clients. Heights from ClientRow's
    28px frames scaled to the logo strip's 18px, so the marks sit level. */
const devtoolsLogos: StripLogo[] = [
  {
    src: "/media/logos/clients/greptile.svg",
    alt: "Greptile",
    width: 256,
    height: 62,
    heightClass: "h-[18px]",
  },
  {
    src: "/media/logos/clients/autumn-pricing.svg",
    alt: "Autumn",
    width: 894,
    height: 220,
    heightClass: "h-[18px]",
  },
  {
    src: "/media/logos/clients/zenact.svg",
    alt: "Zenact",
    width: 1347,
    height: 188,
    heightClass: "h-[11px]",
  },
  {
    src: "/media/logos/clients/revyl.svg",
    alt: "Revyl",
    width: 1100,
    height: 300,
    heightClass: "h-[18px]",
  },
  {
    src: "/media/logos/clients/dayflow.svg",
    alt: "Dayflow",
    width: 1195,
    height: 339,
    heightClass: "h-[18px]",
  },
  {
    src: "/media/logos/clients/workers-io.svg",
    alt: "Workers.io",
    width: 797,
    height: 125,
    heightClass: "h-4",
  },
];

/** The hero frame: two 16:9 frames from the live case studies, cross-faded.
    Zenact's site on a tablet comes first, so the first thing on the page is
    a developer tools website (and it is the page's one LCP image); below desk
    it sits at 35% so the 576/548 crop keeps the whole tablet. Neither is used
    again on the page. Each keeps its case study's alt text. */
const heroFrames: HeroFrame[] = [
  {
    src: "/media/zenact/tablet.avif",
    alt: "Zenact website on a tablet resting on an orange chair, under 'Production-grade QA on day one'",
    credit: "Zenact",
    position: "object-[35%_50%]",
  },
  {
    src: "/media/greptile/hero.avif",
    alt: "Glowing green Greptile logo mark on a dark background",
    credit: "Greptile",
  },
];

const audienceRows = [
  ["An install command to copy", "A security or trust page"],
  ["Docs", "SOC 2 status, stated plainly"],
  ["An API reference and SDKs", "Customer logos"],
  ["The GitHub repository", "Proof it runs at scale"],
];

/** "What we design" as four landscape slides, one client each and none of
    them the page's three devtools case studies (Arjun, 2026-12-17: "use
    different clients' showcase for the services visuals"; 2026-12-18: "using
    landscape visuals, so we'll have more options for visuals"). Each frame is
    from that client's live case study, with its alt; it is 16:9 from desk up
    (4:3 below), so `position` keeps the subject in both crops. Replay's slide
    is its logo loop over its still. */
const deliverables: {
  title: string;
  text: string;
  src: string;
  alt: string;
  href: string;
  video?: string;
  position?: string;
}[] = [
  {
    title: "Brand identity",
    text: "A mark that reads at favicon size, like Replay's.",
    src: "/media/replay/logo-loop-poster.jpg",
    video: "/media/replay/logo-loop.mp4",
    alt: "Replay's arch mark and serif wordmark drawn as vector outlines",
    href: "/case-studies/replay",
  },
  {
    title: "Website",
    text: "One route for developers, one for buyers, built in Webflow, Framer or Next.js.",
    src: "/media/sainapse/img-6.png",
    alt: "Sainapse website homepage on a laptop in tall grass",
    href: "/case-studies/sainapse",
  },
  {
    title: "Product UI and design system",
    text: "Components your engineers build from.",
    src: "/media/fuseai/laptop-login.avif",
    alt: "FuseAI login screen on a laptop",
    href: "/case-studies/fuseai",
    /* A portrait source: the band holding the screen, not the hands. */
    position: "object-[50%_22%]",
  },
  {
    title: "Launch kit",
    text: "Animations, a demo video and social assets.",
    src: "/media/ctgt/billboard.avif",
    alt: "CTGT street billboard reading 'Experience the next evolution of AI governance' over a misty mountain range",
    href: "/case-studies/ctgt",
  },
];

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

const caseStudies = {
  greptile: {
    name: "Greptile",
    descriptor: "AI code review · YC W24",
    lines: ["Greptile says demo bookings doubled after the 2025 rebrand and website went live."],
    href: "/case-studies/greptile",
  },
  autumn: {
    name: "Autumn",
    descriptor: "Billing infrastructure · YC S25",
    lines: [
      "Our 2026 site gave developers an install command, and buyers logos, SOC 2 Type 2 status and proof of scale.",
    ],
    href: "/case-studies/autumn",
  },
  zenact: {
    name: "Zenact",
    descriptor: "AI QA engineer",
    lines: [
      "Zenact couldn't name its pilot customers yet, so we built trust in words: enterprise capabilities and a security section.",
    ],
    href: "/case-studies/zenact",
  },
};

const proofStats = [
  { figure: "41", text: "hires on Contra, rated 5.0" },
  { figure: "6", text: "clients that build developer tools" },
  { figure: "13", text: "YC clients" },
  { figure: "$375M+", text: "raised by our clients" },
];

const faq: FaqItem[] = [
  {
    q: "Is PIXELUP LABS a good fit for a developer tools company?",
    a: "PIXELUP LABS fits funded developer tools companies, seed to Series C, [starting to sell to enterprise buyers](/blog/how-to-look-enterprise-ready). Six have hired us, including Greptile, Autumn and Zenact.",
  },
  {
    q: "Who shouldn't hire PIXELUP LABS?",
    a: "Teams before product-market fit should use a template. None of our six developer tools clients was a multi-product platform or an open-source foundation.",
  },
  {
    q: "How much does a devtools design agency cost?",
    a: "PIXELUP LABS charges [from $15k for a Brand Sprint](/blog/startup-rebrand-cost), $25–40k for brand plus website, and from $6k a month for a retainer. Product UI is priced on its own.",
  },
  {
    q: "Can one agency do the brand, website and product design?",
    a: "Yes: PIXELUP LABS designs all three, pricing product UI on its own. Revyl hired us for all three, plus a component library.",
  },
  {
    q: "What should we ask a devtools design agency before signing?",
    a: "A devtools team should ask who builds the site, who owns the code and what the fixed fee covers. PIXELUP LABS sets the team and fee in a written proposal, and the code is yours at launch.",
  },
  {
    q: "Which developer tools companies have you worked with?",
    a: "PIXELUP LABS has worked with Greptile, Autumn, Zenact, Revyl, Dayflow and Workers.io. Read the [Greptile](/case-studies/greptile), [Autumn](/case-studies/autumn) and [Zenact](/case-studies/zenact) case studies.",
  },
];

/** The page's one schema block: FAQPage, carrying the page's own fields the
    way /faq's does (no separate WebPage schema; Organization and WebSite come
    from the root layout). `<` is escaped so no answer can close the tag. */
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${PAGE_URL}/#webpage`,
  url: PAGE_URL,
  name: title,
  description,
  datePublished: PUBLISHED,
  dateModified: siteUpdated.developerTools,
  isPartOf: { "@id": "https://www.pixeluplabs.com/#website" },
  about: { "@id": "https://www.pixeluplabs.com/#organization" },
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: plainAnswer(item.a) },
  })),
};

// ---------------------------------------------------------------------------
// Layout vocabulary
// ---------------------------------------------------------------------------

/** The chapter bar's short names, one per H2 section, in page order. */
const chapters: Chapter[] = [
  { id: "why-devtools-design-is-different", name: "Why it's different" },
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

/** `sizes`: the frame's width from desk up, and what the phone crop needs. */
const sz = (desk: string, phone = "100vw") => `(min-width: 1200px) ${desk}, ${phone}`;
/** Spans of the 8-column grid: (100vw - 40px of page margin - 140px of
    gutters) / 8 a column, plus the gutters inside the span. */
const W = {
  full: "calc(100vw - 40px)",
  five: "calc(62.5vw - 33px)",
  three: "calc(37.5vw - 28px)",
};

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

/** A Greptile HTML animation over its still, at its native aspect only. */
function Motion({
  src,
  alt,
  embed,
  width,
  height,
  sizes,
  bleed = true,
}: {
  src: string;
  alt: string;
  embed: string;
  width: number;
  height: number;
  sizes: string;
  bleed?: boolean;
}) {
  return (
    <div data-rv="" className={`${frame} ${bleed ? bleedPhone : ""}`}>
      <CaseMediaSlot
        slot={{ media: { type: "image", src }, alt, intrinsicSize: { width, height }, embed }}
        aspect=""
        sizes={sizes}
      />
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

/** "How we know" as unit squares: one per hire, client, or $10M raised. The
    $375M+ is every round our clients announced themselves or that the press
    reported, summed per client (about $380M, checked 2026-12-17; the
    proof-bank patch of that date lists each round). From desk up a row
    holds 13 (so the 13 YC clients are one row), or 12 where the column is
    narrower than that. */
const tallies = [
  { total: 41, on: 41 },
  { total: 6, on: 6 },
  { total: 13, on: 13 },
  { total: 37, on: 37 },
];
/** Below desk: 41 and 6 share a row; 13 has a row with its tally on one line
    beside the figure; $375M+ has a row with its tally across the screen. */
const tallyCell = [
  "max-desk:-ml-4 max-desk:pl-4 max-desk:pr-2.5",
  "max-desk:-mr-4 max-desk:pl-2.5 max-desk:pr-4",
  "max-desk:col-span-2 max-desk:-mx-4 max-desk:flex-row-reverse max-desk:items-start max-desk:justify-between max-desk:px-4",
  "max-desk:col-span-2 max-desk:-mx-4 max-desk:px-4",
];
const tallyWidth = ["w-[156px]", "w-[156px]", "w-[204px] max-desk:mt-7", "w-[332px]"];

function Tally({ total, on, className = "" }: { total: number; on: number; className?: string }) {
  return (
    <div
      data-media="tally"
      aria-hidden="true"
      className={`flex flex-wrap-reverse gap-1 ${className} desk:w-[282px] desk:max-w-full`}
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`h-3 w-3 desk:h-[18px] desk:w-[18px] ${i < on ? "bg-white" : "bg-white/15"}`}
        />
      ))}
    </div>
  );
}

type Shot = { src: string; alt: string; position?: string; sizes: string; embed?: string };

/** A running index for the three case studies (a CSS counter, so it adds no
    words). */
const plate = "text-white/50 [counter-increment:plate] before:content-[counter(plate,decimal-leading-zero)]";

/** One case-study client inside "Developer tools work", the same way round
    for every client: a row of text (the name, descriptor and index over
    columns 1-3, the lines and link over columns 4-8), then the 4:5 frame in
    columns 1-3 beside the wide frame in columns 4-8. The 4:5 frame sets the
    row's height and the wide frame fills it, so posters are never cut. One
    client fits one screen. Both frames link to the case study (the 4:5 one
    is out of the tab order), and hovering either moves the text link's
    arrow. Below desk: name, lines, the wide frame, then the 4:5 one. */
function Study({
  study,
  wide,
  tall,
}: {
  study: { name: string; descriptor: string; lines: string[]; href: string };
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
        <ArrowLink
          href={study.href}
          nudge="motion-safe:group-has-[a[data-rv]:hover]/study:translate-x-[3px]"
        >{`${study.name} case study`}</ArrowLink>
      </div>
      <Frame
        src={wide.src}
        alt={wide.alt}
        href={study.href}
        ratio="aspect-[3/2] desk:aspect-auto"
        position={wide.position}
        sizes={wide.sizes}
        embed={wide.embed}
        className="desk:col-span-5 desk:col-start-4 desk:row-start-2"
      />
      <Frame
        src={tall.src}
        alt={tall.alt}
        href={study.href}
        skipTab
        ratio="aspect-[4/5]"
        position={tall.position}
        sizes={tall.sizes}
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

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

const reviews: Testimonial[] = [testimonials.greptile, testimonials.autumn];

export default function ForDevtoolsPage() {
  return (
    <div className="relative flex flex-col px-4 [counter-reset:chapter_plate] desk:px-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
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
            <p className={`fade-up ${label}`}>Developer tools</p>
            <h1 className={`fade-up ${displayXl} [animation-delay:50ms]`}>
              Design agency for developer tools companies
            </h1>
          </div>
          <div className="contents desk:col-span-3 desk:col-start-6 desk:row-span-2 desk:row-start-1 desk:flex desk:flex-col desk:justify-between desk:gap-6">
            <p className={`fade-up order-2 ${lead} [animation-delay:100ms] desk:order-none desk:pt-8`}>
              Developers already use your tool. We make the brand the buyer who signs can trust too.
            </p>
            <div className="contents desk:flex desk:flex-col desk:gap-5">
              <div className="fade-up order-4 [animation-delay:200ms] desk:order-none">
                <TrustedStrip label="Developer tools clients" logos={devtoolsLogos} />
              </div>
              <div className="fade-up order-5 [animation-delay:250ms] desk:order-none max-desk:[&>div]:flex-row max-desk:[&>div]:flex-wrap max-desk:[&>div]:gap-2 max-desk:[&_a]:w-auto max-desk:[&_a]:min-w-max max-desk:[&_a]:flex-1">
                <CtaButtons />
              </div>
            </div>
          </div>
        </header>

        <div className="fade-up [animation-delay:150ms]">
          <HeroFrames
            frames={heroFrames}
            sizes={sz(W.full, "170vw")}
            className={`aspect-[576/548] desk:aspect-video ${bleedPhone}`}
          />
        </div>

        {/* The answer block, as the lede: one paragraph, its first and last
            sentences at full strength. */}
        <div className={`${grid} gap-y-4 pb-8 pt-8 desk:items-end desk:py-10`}>
          <p className="text-pretty text-[17px] leading-[1.45] tracking-[-0.01em] text-white desk:col-span-4 desk:text-[22px] desk:leading-[1.3] desk:tracking-[-0.02em]">
            PIXELUP LABS is a B2B branding and design agency for funded startups, seed to Series C, developer
            tools companies among them.{" "}
            <span className="text-muted-65">
              We design the brand, website and product UI enterprise buyers trust. Six developer tools teams
              have hired us, including Greptile, Autumn and Zenact.
            </span>{" "}
            Greptile says demo bookings doubled after the 2025 rebrand and website went live.
          </p>
          <div className="desk:col-span-3 desk:col-start-6">
            <ArrowLink href={CONTRA_SERVICES}>See the Brand Sprint on Contra</ArrowLink>
          </div>
        </div>

        {/* Sticks under the Navbar from here to the end of the last chapter. */}
        <ChapterBar chapters={chapters} />

        {/* 01: text left, frames right. The head and the table stick beside
            the two frames. Below desk: head, frames, table. */}
        <section
          id="why-devtools-design-is-different"
          aria-labelledby="why-devtools-design-is-different-heading"
          className={section}
        >
          <div className={`${grid} gap-y-7`}>
            <div className="contents desk:col-span-3 desk:col-start-1 desk:row-start-1 desk:block">
              <div className={stickyText}>
                <div className="order-1 flex flex-col gap-4 desk:gap-5">
                  <Heading id="why-devtools-design-is-different">Why is devtools design different?</Heading>
                  <p className={lead}>Developers adopt your tool. Someone else signs for it.</p>
                </div>
                <table
                  aria-labelledby="why-devtools-design-is-different-heading"
                  className="order-3 w-full border-collapse text-left max-desk:mt-5 max-desk:table-fixed max-desk:border-t-[0.5px] max-desk:border-hairline"
                >
                  <thead>
                    <tr className="border-b-[0.5px] border-hairline">
                      <th
                        scope="col"
                        className={`${label} w-[57%] pb-3 pr-2 align-bottom max-desk:pt-3 desk:w-1/2 desk:pr-4`}
                      >
                        The developer looks for
                      </th>
                      <th
                        scope="col"
                        className={`${label} w-[43%] border-l-[0.5px] border-hairline pb-3 pl-4 align-bottom max-desk:pt-3 desk:w-1/2`}
                      >
                        The buyer checks
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {audienceRows.map(([developer, buyer]) => (
                      <tr key={developer} className="border-b-[0.5px] border-hairline">
                        <td className="py-3 pr-2 align-top text-[16px] leading-[1.4] text-white desk:pr-4">
                          {developer}
                        </td>
                        <td className="border-l-[0.5px] border-hairline py-3 pl-4 align-top text-[16px] leading-[1.4] text-white">
                          {buyer}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className={`${mediaCol} desk:col-start-4`}>
              <figure>
                <Frame
                  src="/media/greptile/dashboard-tablet.avif"
                  alt="Greptile dashboard on a tablet held in two hands: highlight of the week, comments per day, credit summary and monthly usage"
                  href="/case-studies/greptile"
                  ratio="aspect-[1160/696] desk:aspect-video"
                  position="object-[56%_45%]"
                  sizes={sz("calc(81.3vw - 43px)", "130vw")}
                />
                <Credit>
                  <Link href="/case-studies/greptile" className={creditLink}>
                    Greptile · for the developer
                  </Link>
                </Credit>
              </figure>
              <figure>
                <Frame
                  src="/media/zenact/phone-built-for-scale.avif"
                  alt="Hand holding a phone showing Zenact's 'Built for Scale, Security, and Speed' section"
                  href="/case-studies/zenact"
                  ratio="aspect-[4/5] desk:aspect-video"
                  position="object-[49%_48%]"
                  sizes={sz(W.five, "210vw")}
                />
                <Credit>
                  <Link href="/case-studies/zenact" className={creditLink}>
                    Zenact · for the buyer
                  </Link>
                </Credit>
              </figure>
            </div>
          </div>
        </section>

        {/* 02: the heading with the slider's count and buttons beside it,
            then the four things as wide slides that scroll sideways (Slider),
            each frame over its name and line, one client each, no credit row
            (Arjun, 2026-12-17). No scope line (Arjun, 2026-12-18). */}
        <section id="what-we-design" aria-labelledby="what-we-design-heading" className={section}>
          <Slider
            label="What we design, four slides"
            head={
              <div className="desk:col-span-5">
                <Heading id="what-we-design">What we design for developer tools companies</Heading>
              </div>
            }
          >
            {deliverables.map((item) => (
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
              Developer tools work
            </Heading>
          </div>

          {/* Every wide frame and the two 4:5 frames from Autumn and Zenact
              are cut from 16:9 sources, so each asks for the width its height
              needs (the wide frame is about 1.35:1 from desk up). Greptile's
              wide frame is its logo construction animation over its still. */}
          <Study
            study={caseStudies.greptile}
            wide={{
              src: "/media/greptile/logo-construction-poster.jpg",
              alt: "Greptile's mark and wordmark drawn as vector outlines, each detail cut into its final shape",
              embed: "/media/greptile/logo-construction.html?fit=cover",
              sizes: sz("80vw", "120vw"),
            }}
            tall={{
              src: "/media/greptile/grep-trust.avif",
              alt: "Greptile terminal poster: '$ grep -r trust .' over a file list with a race condition flagged",
              position: "object-top",
              sizes: sz(W.three, "100vw"),
            }}
          />
          <Study
            study={caseStudies.autumn}
            wide={{
              src: "/media/autumn/laptop.avif",
              alt: "Autumn homepage on a laptop against a dark pegboard wall",
              position: "max-desk:object-[65%_45%]",
              sizes: sz("80vw", "120vw"),
            }}
            tall={{
              src: "/media/autumn/stop-rebuilding-billing.avif",
              alt: "Autumn poster reading 'Stop rebuilding billing' beside a stack of autumn.ts code windows",
              position: "object-left",
              sizes: sz("84vw", "222vw"),
            }}
          />
          <Study
            study={caseStudies.zenact}
            wide={{
              src: "/media/zenact/laptop-wordmark.avif",
              alt: "Laptop showing the orange zenact wordmark across the footer of Zenact's website",
              sizes: sz("80vw", "120vw"),
            }}
            tall={{
              src: "/media/zenact/hoodie.avif",
              alt: "Black hoodie with the orange zenact wordmark and stacked orange bars on the sleeves",
              sizes: sz("84vw", "222vw"),
            }}
          />
        </section>

        {/* 04: the two quotes directly under the heading, each over a frame of
            the reviewer's project. */}
        <section id="reviews" aria-labelledby="reviews-heading" className={section}>
          <Heading id="reviews">What our clients say</Heading>
          <ul className="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 desk:mt-10 desk:grid-cols-2">
            {reviews.map((review) => (
              <li key={review.slug} className="flex flex-col gap-4 desk:gap-5">
                <div className="flex items-center justify-between gap-4">
                  {review.logo && (
                    <Image
                      src={review.logo.src}
                      alt={`${review.company} logo`}
                      width={review.logo.width}
                      height={review.logo.height}
                      className="h-5 w-auto brightness-0 invert"
                    />
                  )}
                  <a
                    href={review.sourceLink?.href ?? reviewSources[review.source ?? "contra"].href}
                    {...external}
                    className={`${mono} -mr-3 flex min-h-10 min-w-10 items-center justify-end gap-1.5 px-3 text-white/60 transition-colors ${ease} hover:text-white ${focusRing}`}
                  >
                    {review.sourceLink?.name ?? reviewSources[review.source ?? "contra"].name}
                    <ArrowIcon size={10} />
                  </a>
                </div>
                <figure className="flex flex-1 flex-col gap-4 desk:gap-5">
                  <blockquote className={`${lede} desk:pr-10`}>&ldquo;{review.quote}&rdquo;</blockquote>
                  <figcaption className="flex items-center gap-3">
                    {review.photo && (
                      <Image
                        src={review.photo}
                        alt={`${review.name}, ${review.role} of ${review.company}`}
                        width={48}
                        height={48}
                        sizes="48px"
                        className="h-12 w-12 rounded-full object-cover"
                      />
                    )}
                    <span className="flex flex-col text-[16px] leading-[1.3]">
                      <span className="text-white">{review.name}</span>
                      <span className="text-white/60">
                        {review.role}, {review.company}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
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
            <p className={`${lead} ${beside}`}>PIXELUP LABS is a ten-person studio. We publish our prices.</p>
          </div>
          <ul
            className={`${edge} mt-8 grid grid-cols-2 border-hairline desk:mt-10 desk:grid-cols-8 desk:gap-x-5 desk:border-t-[0.5px]`}
          >
            {proofStats.map((stat, i) => (
              <li
                key={stat.figure}
                className={`relative flex flex-col justify-end gap-4 border-t-[0.5px] border-hairline py-5 ${tallyCell[i]} desk:col-span-2 desk:border-t-0 desk:py-8 desk:before:absolute desk:before:inset-y-0 desk:before:-left-2.5 desk:before:border-l-[0.5px] desk:before:border-hairline desk:first:before:hidden`}
              >
                <Tally {...tallies[i]} className={tallyWidth[i]} />
                <p className="flex flex-col gap-3 desk:min-h-[152px]">
                  <span className={`${numeral} max-desk:text-[44px]`}>{stat.figure}</span>{" "}
                  <span className={`${body} max-w-[36ch]`}>{stat.text}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* A band of work between two plates, outside both sections, between
            two hairlines: two frames. From desk up a 4:5 animation sets the row's height and a
            wide still fills the rest. A swipe rail below desk, reachable
            from the keyboard. */}
        <div
          tabIndex={0}
          role="group"
          aria-label="Client work"
          className={`no-scrollbar -mx-4 snap-x snap-mandatory overflow-x-auto border-t-[0.5px] border-hairline desk:contents ${focusRing}`}
        >
          <ul className="flex w-max gap-3 px-4 py-4 desk:-mx-5 desk:grid desk:w-auto desk:grid-cols-8 desk:gap-5 desk:border-t-[0.5px] desk:border-hairline desk:px-5 desk:py-5">
            <li className="w-[72vw] max-w-[340px] shrink-0 snap-center desk:col-span-3 desk:w-auto desk:max-w-none">
              <figure>
                <Motion
                  src="/media/greptile/watches-every-line.avif"
                  alt="Greptile poster reading 'watches every line.' above a lizard, with a review card: 'No line left unread. Safe to merge.'"
                  embed="/media/greptile/watches-every-line.html"
                  width={1440}
                  height={1800}
                  sizes={sz(W.three, "72vw")}
                  bleed={false}
                />
                <Credit>Greptile</Credit>
              </figure>
            </li>
            <li className="w-[72vw] max-w-[340px] shrink-0 snap-center desk:col-span-5 desk:w-auto desk:max-w-none">
              <figure className="desk:flex desk:h-full desk:flex-col">
                <Frame
                  src="/media/zenact/enterprise-section.avif"
                  alt="Zenact's 'Production-grade QA on day one' enterprise section, with the site on a phone in a tall display"
                  ratio="aspect-[4/5] desk:aspect-auto"
                  sizes={sz("80vw", "160vw")}
                  bleed={false}
                  className="desk:flex-1"
                />
                <Credit>Zenact</Credit>
              </figure>
            </li>
          </ul>
        </div>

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
            <div className={`${grid} px-4 max-desk:hidden desk:px-5`}>
              <div className="desk:col-span-3" />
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
                  >
                    <span
                      className={`${mono} absolute left-1.5 top-1/2 -translate-y-1/2 bg-base px-1 text-white before:content-['7.6']`}
                    />
                  </span>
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
              {faq.map((item) => (
                <details
                  key={item.q}
                  name="devtools-faq"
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
                <Heading id="book-a-call">Selling to bigger companies next?</Heading>
                <p className={lead}>
                  Book a call with Daksh. You&apos;ll know what to fix first, and whether we&apos;re the right
                  team.
                </p>
                <div className="flex flex-col gap-2">
                  <CallButton />
                  <ArrowLink href={CONTRA_SERVICES}>See the Brand Sprint on Contra</ArrowLink>
                </div>
              </div>
            </div>
            <div className="min-w-0 desk:col-span-5 desk:col-start-4 desk:row-start-1">
              <Motion
                src="/media/greptile/vibe-check.avif"
                alt="Greptile banner answering 'vibe coding?' with 'vibe check greptile.' over a dot-matrix lizard"
                embed="/media/greptile/vibe-check.html"
                width={2920}
                height={1643}
                sizes={sz(W.five)}
              />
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
