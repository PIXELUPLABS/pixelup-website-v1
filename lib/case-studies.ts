import { links, type ProjectMedia } from "./projects";
import { testimonials } from "./testimonials";

/**
 * Case study page content, mirroring the Figma case study template
 * (one identical layout per project, only copy + media change).
 *
 * Media slots are placeholders for now: when `media` is omitted the slot
 * renders as a solid block matching the Figma placeholder fill (`tone`).
 * Once real assets land, drop files into /public and set `media` — no
 * component changes needed.
 */

/** Background used while a slot has no real asset yet. */
export type MediaTone = "white" | "faint" | "green";

export interface MediaSlot {
  media?: ProjectMedia;
  alt?: string;
  tone?: MediaTone;
  /** Render an image at full width with its source aspect ratio instead of cropping it. */
  intrinsicSize?: {
    width: number;
    height: number;
  };
  /** Logo mark rendered centered on top of the media (as on the homepage cards). */
  overlayLogo?: string;
  /** Client message (Slack or X) pinned top right on a full-width slot (under it on mobile). */
  comment?: MediaComment;
  /** Video only: play once from the start each time it scrolls into view
   * (paused when it leaves, no loop) instead of autoplaying on a loop. */
  playOnView?: boolean;
  /** With `playOnView`: keep looping while in view instead of stopping at the end. */
  loop?: boolean;
  /** Image with `intrinsicSize` only: an animated bar chart drawn over it. */
  chart?: MediaChart;
  /** Image with `intrinsicSize` only: layers that slide into it on scroll-in. */
  layers?: MediaLayers;
  /**
   * Image with `intrinsicSize` only: a self-contained HTML animation (a page
   * under /public, drawn at the image's aspect) played over the image, which
   * stays underneath as its still. The page runs its own play-on-view and
   * reduced-motion handling, and stays transparent until its first frame.
   */
  embed?: string;
  /**
   * With `embed`: start once this share of the frame is in view (e.g. 0.1)
   * and keep playing until it's fully out of view. Without it, the embed
   * plays while half of it is in view.
   */
  embedPlayAt?: number;
  /** Image only: more images (same size as `media`) that crossfade in turn
   * with it, each held for `interval` ms (default 1500). */
  crossfade?: { srcs: string[]; interval?: number };
  /** With `intrinsicSize`: CSS px of the media hidden past the frame's right
   * edge, to cover a hairline baked into the export. */
  hideRight?: number;
  /** Image or video with `intrinsicSize`: scales the media up in its frame
   * so this many CSS px are hidden past every edge (covers an inner border
   * baked into the export). */
  hideEdges?: number;
}

/**
 * Image layers over a slot image exported without them. `moving` layers slide
 * in from `from` and fade up once on scroll-in, inside `clip`; `overlay` sits
 * above them inside the clip (e.g. a soft-light grain) and `front` above
 * everything (e.g. an audience in front of a screen). Boxes are in the slot
 * image's pixels, `at` is seconds from the start of the reveal.
 */
export interface MediaLayers {
  clip: MediaBox;
  /** Offset each moving layer starts at, in image pixels. */
  from: { x: number; y?: number };
  /** Seconds each moving layer takes to settle. */
  duration: number;
  moving: { src: string; box: MediaBox; at: number }[];
  overlay?: { src: string; box: MediaBox; blend?: "soft-light" };
  front?: { src: string; box: MediaBox };
}

/** x, y, width and height in the slot image's own pixels. */
export type MediaBox = [number, number, number, number];

/**
 * Bar-chart columns layered over a mockup exported with its chart hidden,
 * replaying the chart's Figma motion once on scroll-in: each column wipes
 * open top-down and fades in, its bars drop in bottom-up, then its label
 * slides in. Every `at` is seconds from the start of the reveal.
 */
export interface MediaChart {
  /**
   * Dashed "[" and "]" down each column's left and right edges, which stretch
   * with the column as it opens. Lengths in image pixels; `dash` is Figma's
   * dash (and gap) length, drawn with square caps.
   */
  brackets?: { width: number; stroke: number; dash: number; color: string };
  columns: {
    /** The column's clip box. */
    box: MediaBox;
    /** When the column starts opening. */
    at: number;
    label: { src: string; box: MediaBox; at: number };
    caption: { src: string; box: MediaBox };
    bar: { src: string; x: number; width: number; height: number };
    /** Each bar's top edge and start time, top to bottom. */
    bars: { y: number; at: number }[];
  }[];
}

/**
 * A client message pinned to a full-width media slot: a Slack message by
 * default, or a public X post (`variant: "x"`). It types out once on scroll.
 */
export interface MediaComment {
  variant?: "slack" | "x";
  /** Without one, the card shows the sender's initials. */
  avatar?: string;
  name: string;
  /** X only: the sender's handle, without the @. */
  handle?: string;
  /** X only: the post's URL. The X logo and the date link to it. */
  href?: string;
  /** X only: the blue verification check after the name. */
  verified?: boolean;
  /** X only: when it was posted (ISO 8601). Shown in the reader's time zone,
   * as X does, after a UTC first render. */
  datetime?: string;
  /** X only: the counts under the post, as of the date in the entry's comment.
   * Zero or missing counts show the icon alone, as X does. */
  stats?: {
    replies?: number;
    reposts?: number;
    likes?: number;
    bookmarks?: number;
    views?: number;
  };
  /** Sender's org, shown as Slack's badge on the avatar (its first letter). */
  org?: string;
  /** Timestamp as Slack shows it ("Sep 3rd at 3:37 AM") or X does ("Oct 15, 2026"). */
  time?: string;
  /** Slack: a mention chip before the message. X: the "Replying to @…" line. */
  mention?: string;
  /**
   * Blur the @mention chip. The chip keeps its shape, but the name never
   * reaches the browser: CaseMedia sends a same-length placeholder instead.
   */
  blurMention?: boolean;
  quote: string;
  reactions?: { emoji: string; count: number; mine?: boolean }[];
}

/** A row of imagery between sections: one full-bleed slot or a side-by-side pair. */
export type MediaBlock =
  | {
      kind: "full";
      slot: MediaSlot;
      /** Preserve landscape assets instead of using the default full-width crop. */
      aspect?: "standard" | "wide";
    }
  | {
      kind: "pair";
      slots: [MediaSlot, MediaSlot] | [MediaSlot, MediaSlot, MediaSlot];
      /** Preserve landscape assets instead of using the default near-square crop. */
      aspect?: "standard" | "wide";
    }
  | {
      /** Portrait images drifting left in an endless row across a panel (the
       * "Trusted by" marquee, at poster scale). Every slot needs `media` and
       * `intrinsicSize`. */
      kind: "marquee";
      slots: MediaSlot[];
      /** Image behind the row, cropped to the panel. */
      background?: MediaSlot;
      /** Seconds for one full pass of the set. Defaults to 40. */
      duration?: number;
    }
  | {
      /** One wide strip image (with intrinsicSize) scrolling left edge to
       * edge in an endless loop, e.g. a row of medallions or lockups. */
      kind: "strip";
      slot: MediaSlot;
      /** Seconds per loop. Defaults to 40. */
      duration?: number;
    };

export interface FocusItem {
  title: string;
  sub: string;
}

export interface ResultRow {
  label: string;
  text: string;
}

/** A closing sentence ending in an inline link, e.g. "Want to talk about
 * your own brand? Book a call." */
export interface InlineCta {
  text: string;
  label: string;
  href: string;
}

export interface CaseSection {
  heading: string;
  /** Reduce long desktop headings so they stay within two lines. */
  headingSize?: "default" | "compact" | "small";
  /** Lead paragraph above the list/rows. Line breaks are preserved. */
  lead?: string;
  /** "Clarity over cleverness / Making complex workflows simple" pairs. */
  focus?: FocusItem[];
  /** "Week 1: …" metric rows. */
  results?: ResultRow[];
  paragraphs?: string[];
  bullets?: string[];
  /** Closing sentence with an inline link, after the copy (last section). */
  cta?: InlineCta;
  /** Imagery rendered after this section. */
  media: MediaBlock[];
}

export interface FaqItem {
  q: string;
  /** Plain text. On /faq it may also carry blank-line paragraphs, "- " list
      lines and inline [label](href) links (rendered by CaseFaq). */
  a: string;
  /** Anchor id for deep links (/faq#<id>). */
  id?: string;
  href?: string;
  linkLabel?: string;
}

export interface MoreProjectRef {
  /** Must match a slug in lib/projects.ts — card media + link come from there. */
  slug: string;
  tags: string;
}

export interface CaseMetric {
  value: string;
  label: string;
  /** Optional muted sub-line under the label. */
  detail?: string;
}

export type CaseStoryBlock =
  | {
      kind: "context";
      id: string;
      heading: string;
      items: { label: string; text: string }[];
    }
  | {
      kind: "media";
      id: string;
      media: MediaBlock;
    }
  | {
      kind: "challenge";
      id: string;
      index: string;
      heading: string;
      problem: string;
      whyItMattered: string;
      whatWeDid: string;
      outcome: string;
    }
  | {
      kind: "gallery";
      id: string;
      heading: string;
      intro: string;
      media: MediaBlock[];
    }
  | {
      kind: "results";
      id: string;
      heading: string;
      /** Omit to show the heading alone, so the testimonial row that follows
       * is the result. */
      metrics?: CaseMetric[];
    }
  | {
      kind: "testimonial";
      id: string;
      /** Omit for a quiet row with no section heading, placed right after
       * Results so it closes that block. */
      heading?: string;
      quote: string;
      person: {
        name: string;
        role: string;
        company: string;
        headshot?: string;
      };
      /** Where the quote was said publicly, linked after the company
       * ("Founder & CEO, Replay, on X, 15 October 2026"). */
      source?: { label: string; href: string };
      approvalPending?: boolean;
    }
  | {
      kind: "afterLaunch";
      id: string;
      heading: string;
      paragraphs: string[];
      /** Closing sentence with an inline link, after the paragraphs. */
      cta?: InlineCta;
    };

export interface CaseStudyStory {
  company: string;
  statusBadge?: string;
  headline: string;
  /** Let the h1 fill the full column width instead of wrapping at 20ch. */
  fullWidthHeadline?: boolean;
  /** The desktop sidebar copy. Omit to show the study's `description`. */
  summary?: string;
  /** Hero stat row under the headline. Omit to go straight to the hero media. */
  highlights?: CaseMetric[];
  blocks: CaseStoryBlock[];
  faqHeading: string;
  faqs: FaqItem[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  info: {
    client: string;
    year: string;
    involvement: string[];
    /** The live industry pages (app/industry/<slug>) that feature this study, main one first. */
    industries?: { label: string; slug: string }[];
    funding?: string;
    links: { label: string; href: string }[];
  };
  /** Long-form intro shown in the desktop sidebar (hidden on mobile, per Figma). */
  description: string[];
  hero: MediaSlot;
  /** Optional visual immediately after the hero, before the first story section. */
  introMedia?: MediaBlock[];
  /** Optional richer editorial structure. Legacy sections remain the fallback. */
  story?: CaseStudyStory;
  /** Explicitly keep the original detail-page renderer while retaining story data elsewhere. */
  detailLayout?: "legacy" | "story";
  sections: CaseSection[];
  closing?: {
    heading: string;
    headingSize?: "default" | "compact" | "small";
    paragraphs: string[];
    media?: MediaBlock[];
  };
  /** Optional page-specific CTA rendered after the closing media and before the FAQ. */
  endCta?: {
    label: string;
    href: string;
  };
  moreProjects: MoreProjectRef[];
  publication: {
    status: "draft" | "published";
    /** First day this study was public on the site (YYYY-MM-DD). */
    publishedDate: string;
    /**
     * Last day this page's visible content changed (YYYY-MM-DD). Drives the
     * Article JSON-LD `dateModified` and the sitemap `<lastmod>` (not shown
     * on the page). Bump it in the same commit as any content change to this
     * study, including the shared FAQ when this page's layout renders it.
     * Don't bump it for CSS-only changes (see lib/site-dates.ts).
     */
    updatedDate: string;
    blockers?: string[];
  };
}

/**
 * Shared FAQ shown on every case study page: about PIXELUP LABS itself, written
 * to resolve the objections prospects most often bring to a first call.
 */
export const faqHeading = "Frequently asked questions";

export const pixelupFaq: FaqItem[] = [
  {
    q: "What does PIXELUP LABS do?",
    a: "We build brands, websites and products for startups that need to command enterprise trust. Brand identity, website design, product design, design systems, motion and sales assets, all designed together as one system.",
  },
  {
    q: "What results have you delivered for clients?",
    a: "Greptile says demo bookings doubled after the 2025 rebrand and website went live. FuseAI says free-to-paid trial conversion is 20% higher since we redesigned its brand, website and product. Sainapse relaunched ahead of general availability and is now deployed by companies including Ford and Freshworks.",
  },
  {
    q: "How long does a typical engagement take?",
    a: "Brand sprints take 2–4 weeks. Brand plus website projects take 6–8 weeks from kickoff to launch. We regularly deliver under hard deadlines like fundraise announcements and launch dates.",
  },
  {
    q: "What is it like to work with you?",
    a: "You work directly with the team on Slack, with fast turnarounds and quick iterations. No account managers, no layers, no surprises.",
  },
  {
    q: "We already have a brand and website. Do we need to start over?",
    a: "Rarely. Most clients come to us with something functional that no longer matches their ambition. We keep what works and rebuild what holds you back.",
  },
  {
    q: "How do we get started?",
    a: "Book a discovery call or message us on Telegram. We will review where you are today and tell you honestly what we would change.",
  },
];

/**
 * FAQPage structured data (schema.org) for the FAQ block above — same
 * questions/answers shown on every case study page, so Google can surface
 * them as an FAQ rich result. Keep in sync with `pixelupFaq`.
 */
export const pixelupFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: pixelupFaq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const BASE_URL = "https://www.pixeluplabs.com";

/**
 * Article structured data for one case study page, carrying the same
 * `datePublished` / `dateModified` from its `publication`. The dates stay in
 * the schema even though the page no longer shows them. Same shape as the blog's BlogPosting schema (sanity/lib/blog-schema.ts),
 * with the studio as author since case studies aren't bylined.
 */
export function caseStudySchema(study: CaseStudy) {
  const url = `${BASE_URL}/case-studies/${study.slug}`;
  const organization = {
    "@type": "Organization",
    name: "PIXELUP LABS",
    url: `${BASE_URL}/`,
    logo: { "@type": "ImageObject", url: `${BASE_URL}/media/nav-logo.svg` },
  };
  const heroMedia = study.hero.media;
  const image =
    heroMedia?.type === "image"
      ? `${BASE_URL}${heroMedia.src}`
      : heroMedia?.type === "video" && heroMedia.poster
        ? `${BASE_URL}${heroMedia.poster}`
        : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: study.title,
    description: study.metaDescription,
    ...(image ? { image } : {}),
    datePublished: study.publication.publishedDate,
    dateModified: study.publication.updatedDate,
    author: organization,
    publisher: organization,
  };
}

// The story layout FuseAI and Replay use, filled only with copy Greptile's
// case study already had (Arjun, 2026-10-20): the live page's results,
// sidebar `description`, after-launch paragraphs and FAQ, plus the story copy
// this entry carried for that layout (headline, context and challenges).
// Mockups: Figma jfiQlmF7z1j3cq8BDFhuMT (Project showcase), section "Final
// Set" 2024:4825, frames in order, exported 2026-10-20 at 1x (2920×1642
// full width, 1440×1800 pairs), with the logo construction film second.
const greptile: CaseStudy = {
  slug: "greptile",
  title: "Greptile: YC W24 to $25M Series A in 6 Months",
  metaTitle: "Greptile Logo, Brand, Website & Product Design | Case Study",
  metaDescription:
    "How we evolved Greptile's AI code review platform into an enterprise-ready system, doubling demo requests in week one and helping set up a $25M Series A.",
  info: {
    client: "Greptile (AI code review platform)",
    year: "2025",
    involvement: ["Brand Identity", "Product Design", "Website", "Sales Decks"],
    industries: [{ label: "Developer tools", slug: "developer-tools" }],
    links: [{ label: "greptile.com", href: "https://greptile.com" }],
  },
  description: [
    "We partnered with Greptile to evolve their **AI code review platform into an enterprise-ready system**.",
    "Greptile had YC backing and strong technology, but **gaps in product clarity and brand maturity** surfaced as they moved upmarket, where trust is non-negotiable.",
    "We treated the work as **a system design problem**: brand, product, website, and sales assets designed together, prioritizing clarity and trust at every touchpoint.",
    "The impact was immediate. **Demo requests doubled in week one**, and within six months Greptile raised **a $25M Series A at a $180M valuation** led by Benchmark.",
  ],
  // Frame 1.
  hero: {
    media: { type: "image", src: "/media/greptile/hero.avif" },
    alt: "Glowing green Greptile logo mark on a dark background",
    intrinsicSize: { width: 2920, height: 1642 },
  },
  story: {
    company: "Greptile",
    statusBadge: "YC W24 · Series B",
    // Non-breaking spaces keep "Six months" and "$25M Series A." whole, so
    // the full-width lines break at phrases.
    headline:
      "We rebuilt Greptile for enterprise. Six\u00a0months later, it raised a $25M\u00a0Series\u00a0A.",
    fullWidthHeadline: true,
    // Two of the legacy page's results rows, as the stat row at the top, with
    // the figure pulled out as the value (Arjun, 2026-10-20). The bugs row
    // is left out.
    highlights: [
      { value: "2×", label: "Demo requests immediately after launch" },
      {
        value: "$25M",
        label: "Series A raised at $180M valuation, led by Benchmark",
      },
    ],
    blocks: [
      {
        kind: "context",
        id: "context",
        heading:
          "Greptile had the technology enterprise teams needed, but not the trust signals.",
        items: [
          {
            label: "Where Greptile was",
            text: "Greptile had **YC backing, real technical depth and a product that could review complex codebases.**",
          },
          {
            label: "What it needed",
            text: "A system that could **explain the product quickly and feel credible to larger engineering teams.**",
          },
          {
            label: "What was not working",
            text: "The brand, website and product story felt fragmented. **Buyers had to connect the value for themselves.**",
          },
          {
            label: "Why it mattered",
            text: "As Greptile moved upmarket, **every unclear touchpoint added friction to a sale built on trust.**",
          },
        ],
      },
      // Second: the logo construction film (Dhruv, 2026-10-20). Each Motion
      // film on this page runs as its own HTML page (public/media/greptile,
      // built from the film's scenes), over its first frame or Figma still:
      // vector and far lighter than a video export. Every animation on this
      // page starts when it reaches the screen.
      {
        kind: "media",
        id: "snapshot-logo-construction",
        media: {
          kind: "full",
          slot: {
            media: {
              type: "image",
              src: "/media/greptile/logo-construction-poster.jpg",
            },
            alt: "Greptile's mark and wordmark drawn as vector outlines, each detail cut into its final shape",
            intrinsicSize: { width: 1920, height: 1080 },
            embed: "/media/greptile/logo-construction.html",
          },
        },
      },
      // Frame 2 (the wordmark animation) is hidden for now (Dhruv, 2026-10-20).
      // Restore it by uncommenting the block; its files stay in /public.
      // {
      //   kind: "media",
      //   id: "snapshot-wordmark",
      //   media: {
      //     kind: "full",
      //     slot: {
      //       media: { type: "image", src: "/media/greptile/wordmark.avif" },
      //       alt: "The greptile wordmark filled with code, beside a Greptile review comment flagging a check-then-set race",
      //       intrinsicSize: { width: 2920, height: 1642 },
      //       // Code drifting through the letters while Greptile flags lines:
      //       // the wordmark source animation (Dhruv, 2026-10-20), redrawn with
      //       // the frame's own wordmark outline, textures and colours.
      //       embed: "/media/greptile/wordmark.html",
      //     },
      //   },
      // },
      // Frame 3: the type and colour posters as their HTML animations, each
      // played over its Figma still. The pages add the greptile lockup the
      // stills carry and play from the start on each scroll-in.
      {
        kind: "media",
        id: "snapshot-type-colour",
        media: {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/greptile/review-poster.avif" },
              alt: "Greptile type poster reading 'review.', with review notes in Geist Mono down a line-numbered gutter",
              intrinsicSize: { width: 1440, height: 1800 },
              embed: "/media/greptile/review-poster.html",
            },
            {
              media: { type: "image", src: "/media/greptile/color-system.avif" },
              alt: "Greptile's colour system as blocks that resize into each other: #107A4D, #06281B, #3E5D50, #42C583, #AEECC6 and #C5D5CE",
              intrinsicSize: { width: 1440, height: 1800 },
              embed: "/media/greptile/color-system.html",
            },
          ],
        },
      },
      {
        kind: "challenge",
        id: "challenge-one",
        index: "01",
        heading: "Every touchpoint told a different Greptile story.",
        problem:
          "Greptile's technology had moved faster than the way the company presented itself. **Brand, website and sales materials each told a slightly different story.**",
        whyItMattered:
          "Enterprise buyers do not separate the product from the company behind it. **An inconsistent signal makes a capable platform feel like a risk.**",
        whatWeDid:
          "We rebuilt **the identity, positioning, website and sales system together.** Clarity, durability and trust became the filter for every decision.",
        outcome:
          "Greptile had **one coherent system for product, sales and investor conversations** instead of a set of disconnected deliverables.",
      },
      // Frame 4, with its own Figma motion: the dot-matrix strips drift and
      // flicker behind the card (Figma's keyframes, 6 s loop).
      {
        kind: "media",
        id: "snapshot-vibe-check",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/greptile/vibe-check.avif" },
            alt: "Greptile banner answering 'vibe coding?' with 'vibe check greptile.' over a dot-matrix lizard",
            intrinsicSize: { width: 2920, height: 1643 },
            embed: "/media/greptile/vibe-check.html",
          },
        },
      },
      // Frame 5, both posters with their own Figma motion (6 s loops), rebuilt
      // from their layers.
      {
        kind: "media",
        id: "snapshot-posters",
        media: {
          kind: "pair",
          slots: [
            {
              media: {
                type: "image",
                src: "/media/greptile/watches-every-line.avif",
              },
              alt: "Greptile poster reading 'watches every line.' above a lizard, with a review card: 'No line left unread. Safe to merge.'",
              intrinsicSize: { width: 1440, height: 1800 },
              embed: "/media/greptile/watches-every-line.html",
            },
            {
              media: { type: "image", src: "/media/greptile/grep-trust.avif" },
              alt: "Greptile terminal poster: '$ grep -r trust .' over a file list with a race condition flagged",
              intrinsicSize: { width: 1440, height: 1800 },
              embed: "/media/greptile/grep-trust.html",
            },
          ],
        },
      },
      {
        kind: "challenge",
        id: "challenge-two",
        index: "02",
        heading: "Buyers saw the complexity before they saw the value.",
        problem:
          "AI code review crosses repositories, code context and review workflows. **Showing all that complexity at once made the value harder to see.**",
        whyItMattered:
          "If a buyer could not understand the workflow quickly, **the demo had to explain the interface before it could prove the outcome.**",
        whatWeDid:
          "We **simplified the hierarchy, clarified key paths** and carried the same visual logic from the website into the product experience.",
        outcome:
          "After launch, **demo requests doubled in the first week** and the product story gave sales a clearer starting point.",
      },
      // Frame 6, played as the stats loop film.
      {
        kind: "media",
        id: "snapshot-results-eye",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/greptile/stats-eye.avif" },
            alt: "Greptile's results around a dot-matrix eye: 200% demo requests in week one, 180k+ bugs caught in month one, $25M Series A in month six",
            intrinsicSize: { width: 2920, height: 1643 },
            embed: "/media/greptile/stats-eye.html",
          },
        },
      },
      // Frame 7, its SDS cover played as the SDS film.
      {
        kind: "media",
        id: "snapshot-app-icon-sds",
        media: {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/greptile/app-icon.avif" },
              alt: "Greptile app icon: the white mark on a green tile",
              intrinsicSize: { width: 1440, height: 1800 },
            },
            {
              media: { type: "image", src: "/media/greptile/design-system.avif" },
              alt: "Cover of the Greptile SDS, its design system, over columns of code",
              intrinsicSize: { width: 1440, height: 1800 },
              // The SDS film: code rows scrolling behind the claw cut-out.
              embed: "/media/greptile/design-system.html",
            },
          ],
        },
      },
      // Frame 8.
      {
        kind: "media",
        id: "snapshot-subway",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/greptile/subway-poster.avif" },
            alt: "Greptile poster in a subway car: a halftone lizard above a sign-up strip with a QR code",
            intrinsicSize: { width: 2920, height: 1643 },
          },
        },
      },
      {
        kind: "results",
        id: "results",
        heading: "In their own words.",
      },
      // Daksh's Contra review, shared with the /call slider through
      // lib/testimonials.ts so the quote has one source. No heading: it sits
      // under the results block's heading as the result itself.
      {
        kind: "testimonial",
        id: "testimonial",
        quote: testimonials.greptile.quote,
        person: {
          name: testimonials.greptile.name,
          role: testimonials.greptile.role,
          company: testimonials.greptile.company,
          headshot: "/media/greptile/daksh-gupta.png",
        },
      },
      // Frame 9, played as the dashboard film: the UI builds on the tablet,
      // then keeps updating.
      {
        kind: "media",
        id: "snapshot-dashboard",
        media: {
          kind: "full",
          slot: {
            media: {
              type: "image",
              src: "/media/greptile/dashboard-tablet.avif",
            },
            alt: "Greptile dashboard on a tablet held in two hands: highlight of the week, comments per day, credit summary and monthly usage",
            intrinsicSize: { width: 2920, height: 1642 },
            embed: "/media/greptile/dashboard.html",
          },
        },
      },
      // Frames 2145 and 2179 (added 2026-10-20), stills: the mobile site and a
      // dashboard close-up.
      {
        kind: "media",
        id: "snapshot-phone-dashboard",
        media: {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/greptile/phone.avif" },
              alt: "Greptile's mobile site on a phone: a dot-matrix '</>' above its purpose line and a 'Try for free' button",
              intrinsicSize: { width: 1440, height: 1800 },
            },
            {
              media: { type: "image", src: "/media/greptile/dashboard-detail.avif" },
              alt: "Close-up of the Greptile dashboard: repositories with week-on-week change, and monthly usage as rows of green dots",
              intrinsicSize: { width: 1440, height: 1800 },
            },
          ],
        },
      },
      {
        kind: "afterLaunch",
        id: "after-launch",
        heading: "Then Greptile started sending other YC founders our way.",
        paragraphs: [
          "Beyond metrics, our work became **Greptile's internal standard** for how they present themselves across product, sales, and investor touchpoints.",
          "Greptile began **referring us to other YC founders**. One introduction turned into several, and this collaboration became the foundation for our long-term partnerships across the YC ecosystem.",
          "Today, we work closely with **multiple YC-backed teams**, helping them translate strong technology into clear, credible systems.",
        ],
        cta: {
          text: "Want to talk about your own brand?",
          label: "Book a call",
          href: "/call",
        },
      },
    ],
    faqHeading,
    faqs: pixelupFaq,
  },
  sections: [],
  endCta: {
    label: "Book a call",
    href: links.discoveryCall,
  },
  moreProjects: [
    { slug: "sainapse", tags: "Branding, Website & Motion Design" },
    { slug: "sully", tags: "Website & Motion Design" },
  ],
  publication: {
    status: "published",
    publishedDate: "2026-07-03",
    updatedDate: "2026-11-23",
  },
};

const sainapse: CaseStudy = {
  slug: "sainapse",
  title: "Sainapse: From Technical Product to Enterprise Standard",
  metaTitle: "Sainapse Branding & Website Design | Case Study",
  metaDescription:
    "A full system rebuild for Sainapse's agentic AI support platform: brand voice, visual identity and web presence, designed together ahead of its GA launch.",
  info: {
    client: "Sainapse (AI Customer Support Platform)",
    year: "2025",
    involvement: ["Brand Identity", "Website Design", "Webflow Development"],
    links: [{ label: "sainapse.ai", href: "https://sainapse-staging.webflow.io/" }],
  },
  description: [
    "After seven years and 2M+ production tickets, Sainapse had proven technology, but a brand that couldn't keep pace. Their identity felt fragmented, technical, and hard to explain.",
    "As Sainapse neared general availability, enterprise buyers needed clarity and confidence that the platform was built to scale.",
    "We approached this as a complete system rebuild: brand voice, visual identity, and web presence designed together to communicate one truth, proof over promise. Every decision reinforced precision, traceability, and calm confidence.",
    "The result was a brand that finally matched the sophistication of the platform underneath.",
  ],
  hero: {
    media: { type: "video", src: "/media/sainapse.mp4" },
    alt: "Sainapse brand reveal motion loop",
    overlayLogo: "/media/sainapse.svg",
  },
  sections: [
    {
      heading: "How Did We Approach the Project?",
      lead: "We treated this as a credibility problem, not a cosmetics one.\nOur focus:",
      focus: [
        {
          title: "Proof over promise",
          sub: "Leading with outcomes and evidence, never novelty or hype",
        },
        {
          title: "Precision in language",
          sub: "Clear voice that speaks like a systems engineer, not marketer",
        },
        {
          title: "Trust at every touchpoint",
          sub: "Calm, evidence-first tone that balances momentum with reliability",
        },
        {
          title: "Unified system design",
          sub: "Brand, positioning, and web presence aligned into one coherent signal",
        },
      ],
      media: [
        {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/sainapse/img-1.png" },
              alt: "Sainapse brand color palette swatches from dark to lavender",
              tone: "white",
            },
            {
              media: { type: "image", src: "/media/sainapse/img-2.png" },
              alt: "Sainapse Ronzino type specimen with agentic explainable AI tagline",
              tone: "white",
            },
          ],
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/sainapse/img-3.png" },
            alt: "Sainapse Rethink Enterprise Intelligence brand film on a cinema screen",
          },
        },
      ],
    },
    {
      heading: "What Results Did Sainapse Achieve?",
      results: [
        {
          label: "Month 1:",
          text: "Supported 2M+ tickets in production post-launch",
        },
        {
          label: "Projection:",
          text: "On track to power 10M+ tickets by March 2026",
        },
        {
          label: "Impact:",
          text: "Up to 93% deflection achieved across enterprise deployments",
        },
        {
          label: "Adoption:",
          text: "Deployed by Fortune 500 companies including Ford, Avery Dennison, and Freshworks",
        },
      ],
      paragraphs: [
        "Beyond metrics, the rebrand became Sainapse's internal standard for how they present themselves across sales, product, and customer touchpoints.",
      ],
      media: [
        {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/sainapse/img-4.png" },
              alt: "Sainapse mobile website hero on a phone against red fabric",
            },
            {
              media: { type: "image", src: "/media/sainapse/img-5.png" },
              alt: "Sainapse AI customer support whitepaper booklets lying on sand",
            },
          ],
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/sainapse/img-6.png" },
            alt: "Sainapse website homepage on a laptop in tall grass",
          },
        },
      ],
    },
    {
      heading: "What Happened After Launch?",
      paragraphs: [
        "The website shifted from explaining what the product does to demonstrating why it works. Sales conversations moved from technical justification to strategic value.",
        "The brand system became the foundation for all customer-facing materials, from pitch decks to product documentation.",
      ],
      cta: {
        text: "Want to talk about your own brand?",
        label: "Book a call",
        href: "/call",
      },
      media: [
        {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/sainapse/img-7.png" },
              alt: "Sainapse enterprise customer support poster with moody surfer imagery",
            },
            {
              media: { type: "image", src: "/media/sainapse/img-8.png" },
              alt: "Sainapse Rethink Enterprise Intelligence tablet screen on a leather sofa",
            },
          ],
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/sainapse/img-9.png" },
            alt: "Sainapse Rethink Enterprise Intelligence framed billboard poster mockup",
          },
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/sainapse/img-10.png" },
            alt: "Sainapse dark product page on a tablet held in hands",
          },
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/sainapse/img-11.png" },
            alt: "Sainapse dark dashboard UI displayed on a desktop monitor",
          },
        },
      ],
    },
  ],
  moreProjects: [
    { slug: "sully", tags: "Website & Motion Design" },
    { slug: "greptile", tags: "Branding & Product Design" },
  ],
  publication: {
    status: "published",
    publishedDate: "2026-07-03",
    updatedDate: "2026-11-23",
  },
};

const sully: CaseStudy = {
  slug: "sully",
  title: "Sully: From Liability to Deal Closer in 11 Months",
  metaTitle: "Sully AI Website & Motion Design | Case Study",
  metaDescription:
    "How we turned Sully's website into a deal closer with motion-driven explainers, alongside 26x scale and a $32M+ raise at a $150M valuation.",
  info: {
    client: "Sully (AI Healthcare Platform)",
    year: "2025",
    involvement: [
      "Website Design",
      "Product Pages",
      "Motion Design",
      "Framer Development",
    ],
    industries: [{ label: "AI", slug: "ai" }],
    links: [{ label: "sully.ai", href: "https://sully.ai" }],
  },
  description: [
    "Sully grew from $0.5M to $5M ARR in 9 months, but their website wasn't keeping up.",
    "Enterprise buyers found an outdated site that didn't match the product, a liability when closing $15M+ hospital contracts.",
    "Every page, motion sequence, and explainer was built to help hospital executives grasp complex AI workflows before the demo.",
    "One explainer page helped close a major enterprise contract. Within 11 months, Sully scaled 26x and raised $32M+ at a $150M valuation.",
  ],
  hero: {
    media: { type: "image", src: "/media/sully.jpg" },
    alt: "Sully.ai homepage hero on a laptop mockup, website design by PIXELUP LABS",
  },
  sections: [
    {
      heading: "How Did We Approach the Project?",
      lead: "We treated this as a sales enablement problem, not a website redesign.\nOur focus:",
      focus: [
        {
          title: "Show, don't tell",
          sub: "Motion-driven explainers that demonstrate how AI agents work in real workflows",
        },
        {
          title: "Enterprise clarity",
          sub: "Hospital executives don't read walls of text; they need visual stories",
        },
        {
          title: "Consistent brand system",
          sub: "Unified design language across all touchpoints",
        },
      ],
      media: [
        {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/sully/img-1.png" },
              alt: "Sully.ai autonomous care network diagram on a floating tablet",
            },
            {
              media: { type: "image", src: "/media/sully/img-2.png" },
              alt: "Sully.ai AI Receptionist features page on a laptop",
            },
          ],
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/sully/img-3.png" },
            alt: "Sully.ai homepage hero projected on stage before an audience",
          },
        },
      ],
    },
    {
      heading: "What Results Did Sully Achieve?",
      results: [
        {
          label: "Immediate:",
          text: "Website became a sales asset, deals that stalled started moving",
        },
        {
          label: "Month 1:",
          text: "One concept explainer page directly closed a major enterprise contract",
        },
        {
          label: "Month 11:",
          text: "Scaled 26x, adding 20M+ minutes to healthcare workforce capacity",
        },
        { label: "Funding:", text: "Raised $32M+ total at $150M valuation" },
      ],
      paragraphs: [
        "Beyond metrics, the website became Sully's standard for how they present complex AI workflows to enterprise buyers.",
      ],
      media: [
        {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/sully/img-4.png" },
              alt: "Sully.ai mobile homepage held in a hand against blue sky",
            },
            {
              media: { type: "image", src: "/media/sully/img-5.png" },
              alt: "Sully.ai appointments booking product page on a dark laptop",
            },
          ],
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/sully/img-6.png" },
            alt: "Sully.ai scribes-versus-dictation comparison page on a laptop",
          },
        },
      ],
    },
    {
      heading: "What Happened After Launch?",
      paragraphs: [
        "Enterprise buyers began understanding the product before demos started. Sales conversations shifted from explaining workflows to discussing implementation.",
        "The motion-driven pages became internal references for how Sully communicates product value across all channels.",
      ],
      cta: {
        text: "Want to talk about your own brand?",
        label: "Book a call",
        href: "/call",
      },
      media: [
        {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/sully/img-7.png" },
              alt: "Sully.ai hospital impact stats page on a laptop",
            },
            {
              media: { type: "image", src: "/media/sully/img-8.png" },
              alt: "Sully.ai clinical co-pilot mobile screen on a leather chair",
            },
          ],
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/sully/img-9.png" },
            alt: "Sully.ai Partner with Sully Labs page on a phone",
          },
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/sully/img-10.png" },
            alt: "Sully.ai EPIC and EHR integrations explainer page on a laptop",
            tone: "white",
          },
        },
      ],
    },
  ],
  moreProjects: [
    { slug: "greptile", tags: "Branding & Product Design" },
    { slug: "sainapse", tags: "Branding, Website & Motion Design" },
  ],
  publication: {
    status: "published",
    publishedDate: "2026-07-03",
    updatedDate: "2026-11-23",
  },
};

// Shared by the hero highlights and the Results block so the two never drift.
const streamlineMetrics: CaseMetric[] = [
  { value: "40+", label: "Unique page designs" },
  { value: "200+", label: "Pages on one system" },
  { value: "100+", label: "Touchpoints" },
  { value: "F500", label: "Enterprise conversations" },
];

const streamline: CaseStudy = {
  slug: "streamline",
  title:
    "We repositioned Streamline for enterprise, then scaled the brand across 200 pages.",
  metaTitle: "Streamline AI Branding, Website & Design System | Case Study",
  metaDescription:
    "PIXELUP LABS repositioned Streamline for enterprise legal teams and built a brand, website and design system that scaled across more than 200 pages.",
  info: {
    client: "Streamline (AI Platform for Legal Operations)",
    year: "2026",
    involvement: [
      "Brand Identity",
      "Positioning",
      "Website Design",
      "Design System",
      "Webflow Development",
    ],
    links: [{ label: "streamline.ai", href: "https://www.streamline.ai/" }],
  },
  description: [
    "Streamline AI had built a product capable of serving enterprise legal teams, but its brand and website reflected an earlier stage of the company.",
    "The product had evolved significantly, but the website had not. Newer competitors with less capable products appeared more credible simply because they presented themselves better online.",
    "As they prepared to expand into larger enterprise accounts and launch a new PR initiative, we partnered with them to reposition the business as the modern AI platform for legal operations.",
    "This project was about aligning the company's digital presence with the quality of the product they had already built.",
  ],
  hero: {
    media: { type: "image", src: "/media/streamline.png" },
    alt: "Streamline serif wordmark over a collage of legal AI product cards with a woman working at a desk",
  },
  story: {
    company: "Streamline",
    statusBadge: "Series A · Legal AI",
    headline:
      "We repositioned Streamline for enterprise, then scaled the brand across 200 pages.",
    summary:
      "Streamline was growing fast. The product was getting better, the company was moving into bigger accounts, and the old brand no longer fit. So we rebuilt it and made sure it could work across 100+ marketing, GTM and product touchpoints.",
    highlights: streamlineMetrics,
    blocks: [
      {
        kind: "context",
        id: "context",
        heading: "Why the old brand was no longer a good fit.",
        items: [
          {
            label: "Where Streamline was",
            text: "Streamline had a mature AI platform built for enterprise legal teams. The product was getting better and the company was moving into bigger accounts.",
          },
          {
            label: "What the market looked like",
            text: "When we looked at the competition, some newer competitors simply looked more modern, more credible and more enterprise-ready.",
          },
          {
            label: "How we found the gap",
            text: "We went deep into the business: a brand workshop with the team, a study of the competitive landscape, a map of their buyers, and time spent understanding the product.",
          },
          {
            label: "Why it mattered",
            text: "The gap became obvious. Their brand system was holding them back, and that mattered even more because Streamline was selling to Chief Legal Officers, General Counsels, legal ops teams and legal teams inside large companies.",
          },
        ],
      },
      {
        kind: "media",
        id: "snapshot-collage",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/streamline/img-5.png" },
            alt: "Streamline website collage with desktop homepage, mobile mockup, and integration tiles",
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-modern-legal",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/streamline/img-2.png" },
            alt: "Streamline 'Built for how modern legal teams work' website section on a green textured background",
          },
        },
      },
      {
        kind: "challenge",
        id: "challenge-one",
        index: "01",
        heading: "Our first instinct was to make Streamline much bolder.",
        problem:
          "If the old brand was underselling the product, the new one needed to make a much stronger statement. So we explored three creative directions: more colour, more gradients, more conceptual imagery, more personality.",
        whyItMattered:
          "After the first round of feedback, we realised we had pushed too far. The new directions felt modern, but they no longer looked like a company built for enterprise legal teams. They were not lawyer-like.",
        whatWeDid:
          "The answer was not to make Streamline as different as possible. It was to make them feel modern without losing the trust their buyers expected. The question changed from how bold we could make Streamline to how modern we could make it without losing the maturity the product already had. The brief became: legal-tech serious, modern flavour.",
        outcome:
          "That principle guided every decision from there. Royal blue became the primary colour and leaf green the secondary. Neutrals did a lot of the work. Product and illustration supported the copy instead of overpowering it, and gradients and textures stayed but became more subtle.",
      },
      {
        kind: "media",
        id: "snapshot-brand",
        media: {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/streamline/img-3.png" },
              alt: "Streamline document knowledge graph and Slack AI conversation cards on a green glass background",
            },
            {
              media: { type: "image", src: "/media/streamline/img-4.png" },
              alt: "Streamline mobile integrations screen 'We work where your team already works'",
            },
          ],
        },
      },
      {
        kind: "media",
        id: "snapshot-integrations",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/streamline/img-6.png" },
            alt: "Streamline integrations strip with Ironclad, Microsoft Teams, Slack, Salesforce, Jira, and DocuSign",
            tone: "white",
          },
        },
      },
      {
        kind: "challenge",
        id: "challenge-two",
        index: "02",
        heading: "Getting the brand right was only half the job.",
        problem:
          "Finding the right visual direction solved the perception problem. The next challenge was making it work across the entire website and every marketing touchpoint.",
        whyItMattered:
          "Streamline did not need a five-page marketing site. The project grew to 40+ unique page designs, with the system extending across 200+ pages. A page written for a General Counsel had to tell a completely different story from an AI Contract Review page.",
        whatWeDid:
          "We turned the brand into a design system: reusable components, page structures, product templates, design rules and an illustration system that could stretch across the whole website. The illustrations had to support dozens of different ideas without making every page feel disconnected.",
        outcome:
          "By this point we were not just designing a new brand. We were building a system Streamline could keep using as the company grew.",
      },
      {
        kind: "gallery",
        id: "gallery-system",
        heading: "One system, 200+ pages.",
        intro:
          "Product, feature, industry, team and resource pages all run on the same components, so a General Counsel page and an AI Contract Review page can tell different stories without looking like different companies.",
        media: [
          {
            kind: "full",
            slot: {
              media: { type: "image", src: "/media/streamline/img-7.png" },
              alt: "Streamline 'Built for how modern legal teams work' team page on a tablet held in hands",
            },
          },
          {
            kind: "full",
            slot: {
              media: { type: "image", src: "/media/streamline/img-8.png" },
              alt: "Streamline resources section 'Insight for legal operations leaders' on a green background",
            },
          },
        ],
      },
      {
        kind: "results",
        id: "results",
        heading: "Results",
        metrics: streamlineMetrics,
      },
      {
        kind: "media",
        id: "snapshot-homepage",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/streamline/img-1.png" },
            alt: "Streamline homepage hero 'In-house legal runs on Streamline' on a tablet held in hands",
          },
        },
      },
      {
        kind: "afterLaunch",
        id: "after-launch",
        heading: "And this is where Streamline ended up.",
        paragraphs: [
          "Streamline had much more than a new homepage. They had a brand that finally matched the maturity of the product behind it, a design system that could extend across all the touchpoints, and a website built around the perception they needed with enterprise legal buyers.",
          "After launch, the team also reported positive customer feedback and stronger enterprise conversations, including with Fortune 500 companies. You can see the live site at streamline.ai.",
          "We work with AI and B2B SaaS teams on brand, web and product design, helping them move upmarket.",
        ],
        cta: {
          text: "If you recognised Streamline's problem in your own company,",
          label: "book a call",
          href: "/call",
        },
      },
      {
        kind: "media",
        id: "snapshot-laptop",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/streamline/img-9.png" },
            alt: "Streamline resources page on a laptop resting on a stone slab",
          },
        },
      },
    ],
    faqHeading,
    faqs: pixelupFaq,
  },
  endCta: {
    label: "Book a call",
    href: links.discoveryCall,
  },
  sections: [
    {
      heading: "How Did We Approach the Project?",
      lead: "We focused on understanding the business before the visuals.\nOur focus:",
      focus: [
        {
          title: "Aligning on the future",
          sub: "Brand strategy anchored to the long-term vision",
        },
        {
          title: "Understanding the competitive landscape",
          sub: "Finding where competitors won on perception alone",
        },
        {
          title: "Building the positioning",
          sub: "Clear messaging, differentiators, and buyer personas",
        },
        {
          title: "Designing a scalable system",
          sub: "One brand system powering hundreds of pages",
        },
      ],
      media: [
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/streamline/img-5.png" },
            alt: "Streamline website collage with desktop homepage, mobile mockup, and integration tiles",
          },
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/streamline/img-2.png" },
            alt: "Streamline 'Built for how modern legal teams work' website section on a green textured background",
          },
        },
      ],
    },
    {
      heading: "What Results Did Streamline Achieve?",
      results: [
        {
          label: "Launch:",
          text: "Refreshed brand shipped with the PR initiative",
        },
        {
          label: "Customers:",
          text: "Positive feedback on the new experience",
        },
        {
          label: "Pipeline:",
          text: "Stronger enterprise and Fortune 500 conversations",
        },
        {
          label: "Scale:",
          text: "One design system across 200+ pages",
        },
      ],
      paragraphs: [
        "The redesign was not just a visual update. It gave Streamline a digital presence that reflected the maturity of its product and supported its move toward larger enterprise customers.",
      ],
      media: [
        {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/streamline/img-3.png" },
              alt: "Streamline document knowledge graph and Slack AI conversation cards on a green glass background",
            },
            {
              media: { type: "image", src: "/media/streamline/img-4.png" },
              alt: "Streamline mobile integrations screen 'We work where your team already works'",
            },
          ],
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/streamline/img-1.png" },
            alt: "Streamline homepage hero 'In-house legal runs on Streamline' on a tablet held in hands",
          },
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/streamline/img-6.png" },
            alt: "Streamline integrations strip with Ironclad, Microsoft Teams, Slack, Salesforce, Jira, and DocuSign",
            tone: "white",
          },
        },
      ],
    },
    {
      heading: "What Happened After Launch?",
      paragraphs: [
        "The website became more than a marketing asset. Using a shared design system, we rebuilt over 200 pages across product, feature, industry, team, and resource sections while maintaining consistency throughout the experience.",
        "As the product continues to evolve, the team now has a scalable foundation that supports future launches, new messaging, and ongoing growth without needing to redesign the website from scratch.",
      ],
      media: [
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/streamline/img-7.png" },
            alt: "Streamline 'Built for how modern legal teams work' team page on a tablet held in hands",
          },
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/streamline/img-8.png" },
            alt: "Streamline resources section 'Insight for legal operations leaders' on a green background",
          },
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/streamline/img-9.png" },
            alt: "Streamline resources page on a laptop resting on a stone slab",
          },
        },
      ],
    },
  ],
  moreProjects: [
    { slug: "greptile", tags: "Branding & Product Design" },
    { slug: "sully", tags: "Website & Motion Design" },
  ],
  publication: {
    status: "published",
    publishedDate: "2026-08-07",
    updatedDate: "2026-11-23",
  },
};

const henryLabs: CaseStudy = {
  slug: "henrylabs",
  title:
    "We built the Henry Labs brand, then carried it across every touchpoint.",
  metaTitle: "Henry Labs Branding, Website & Product Design | Case Study",
  metaDescription:
    "PIXELUP LABS built the brand, website, partner dashboard and checkout for Henry Labs, a founding member of the Agentic Commerce Consortium.",
  info: {
    client: "Henry Labs",
    year: "2026",
    involvement: [
      "Positioning",
      "Brand",
      "Website",
      "Product",
      "Webflow Development",
    ],
    industries: [
      { label: "SaaS", slug: "saas" },
      { label: "Fintech", slug: "fintech" },
    ],
    funding: "Private",
    links: [
      { label: "henrylabs.ai", href: "https://www.henrylabs.ai/" },
      { label: "@henrylabs on X", href: "https://x.com/henrylabs" },
    ],
  },
  description: [
    "Henry Labs is building the checkout layer for agentic commerce.",
    "They brought us in for the brand. Then we got into the product and the job got bigger.",
    "We ended up designing the website, partner dashboard, consumer checkout and the design system used across them.",
    "Here is the work.",
  ],
  hero: {
    media: {
      type: "video",
      src: "/media/henry-labs/hero.mp4",
      poster: "/media/henry-labs/hero-poster.jpg",
    },
    alt: "Henry Labs brand film showing the new identity across posters and brand applications",
  },
  story: {
    company: "Henry Labs",
    statusBadge: "Agentic commerce · Checkout",
    headline:
      "We built the Henry Labs brand, then carried it across every touchpoint.",
    summary:
      "Henry Labs builds the checkout layer for agentic commerce, used by AI shopping apps like Price.com and Aesthetic. Its one-click checkout was **cited by Visa** in December 2025, and it is a **founding member of the Agentic Commerce Consortium**, alongside Rye, Crossmint and Lithic.",
    blocks: [
      {
        kind: "context",
        id: "context",
        heading: "Why the brand was behind the company.",
        items: [
          {
            label: "Where Henry Labs was",
            text: "Henry Labs builds checkout for AI shopping apps. **Visa had already cited their one-click checkout**, and they were a **founding member of the Agentic Commerce Consortium**.",
          },
          {
            label: "What the market looked like",
            text: "Agentic commerce was filling up fast with startups that all sounded the same. Platforms choosing a checkout partner **could not tell them apart**.",
          },
          {
            label: "How we found the gap",
            text: "A competitor analysis and a product deep dive showed what Henry Labs really sells: **an SDK platforms build on, not a shopping app**.",
          },
          {
            label: "Why it mattered",
            text: "Platforms trust Henry Labs with their transactions and revenue. The company had earned that trust. **The brand still looked early-stage.**",
          },
        ],
      },
      {
        kind: "media",
        id: "snapshot-landscape",
        media: {
          kind: "full",
          aspect: "wide",
          slot: {
            media: { type: "image", src: "/media/henry-labs/64.avif" },
            alt: "Henry Labs wordmark over a blue and orange mountain landscape",
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-posters",
        media: {
          kind: "full",
          aspect: "wide",
          slot: {
            media: { type: "image", src: "/media/henry-labs/65.avif" },
            alt: "Henry Labs positioning posters using the mountain imagery and angular brand mark",
          },
        },
      },
      {
        kind: "challenge",
        id: "challenge-one",
        index: "01",
        heading: "Shoppers see the Henry button. Platforms sign the contract.",
        problem:
          "Shoppers meet Henry Labs as a checkout button. Platforms meet it as infrastructure they trust with revenue. A shopper-first brand would look **forgettable to the actual buyer**.",
        whyItMattered:
          "The founders wanted **ethereal and technical, not consumer**. Too soft reads like a shopping app. Too cold looks like every payments API.",
        whatWeDid:
          "We designed **for the platform buyer first**. Landscape imagery and a sunset palette carried the ethereal. Precise type, grids and real product UI carried the technical.",
        outcome:
          "One identity **quiet enough to sit inside another company's checkout**, and **serious enough for a partner pitch**.",
      },
      {
        kind: "media",
        id: "snapshot-execution-layer",
        media: {
          kind: "full",
          aspect: "wide",
          slot: {
            media: { type: "image", src: "/media/henry-labs/66.avif" },
            alt: "Henry Labs execution layer positioning beside an illuminated shopping cart",
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-conference",
        media: {
          kind: "full",
          aspect: "wide",
          slot: {
            media: { type: "image", src: "/media/henry-labs/58.avif" },
            alt: "Henry Labs identity and positioning presented on a large conference screen",
          },
        },
      },
      {
        kind: "challenge",
        id: "challenge-two",
        index: "02",
        heading: "Then the brand project turned into a product project.",
        problem:
          "A month into the brand work, Henry Labs **asked us to design the product too**: checkout and the partner dashboard, in a four-week sprint.",
        whyItMattered:
          "Partners wanted sales, traffic and referrals at a glance. **The old dashboard buried all three.** Shoppers just wanted to buy.",
        whatWeDid:
          "We mapped both personas, audited the checkout flow and **designed checkout first, handing it to their engineers mid-sprint**.",
        outcome:
          "**One design system, two hierarchies.** Partners see revenue first. Shoppers see their cart.",
      },
      {
        kind: "media",
        id: "snapshot-personas",
        media: {
          kind: "full",
          slot: {
            media: {
              type: "image",
              src: "/media/henry-labs/figjam-user-personas.png",
            },
            alt: "Henry Labs FigJam research board mapping partner and shopper personas",
            intrinsicSize: { width: 5594, height: 3062 },
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-checkout-flow",
        media: {
          kind: "full",
          slot: {
            media: {
              type: "image",
              src: "/media/henry-labs/figjam-checkout-flow.png",
            },
            alt: "Henry Labs FigJam board mapping the audited checkout and shopper flows",
            intrinsicSize: { width: 5594, height: 3062 },
          },
        },
      },
      {
        kind: "gallery",
        id: "gallery-system",
        heading: "One brand, three products.",
        intro:
          "The website, partner dashboard and consumer checkout all run on **the same design system**, so a shopper at checkout and a partner checking revenue are looking at the same company. The website tells the story in the order a buyer needs it: product data, universal cart, embedded checkout, then the analytics that come after.",
        media: [
          {
            kind: "full",
            aspect: "wide",
            slot: {
              media: { type: "image", src: "/media/henry-labs/asset-2.avif" },
              alt: "Henry Labs website hero 'Own your checkout.' over a glowing mountain landscape",
            },
          },
          {
            kind: "full",
            aspect: "wide",
            slot: {
              media: {
                type: "image",
                src: "/media/henry-labs/frame-2147244046.avif",
              },
              alt: "Henry Labs website displayed on a laptop against a black and silver landscape",
            },
          },
          {
            kind: "full",
            aspect: "wide",
            slot: {
              media: {
                type: "image",
                src: "/media/henry-labs/frame-2147244048.avif",
              },
              alt: "Henry Labs mobile features section on a phone framed by a torn chain-link fence",
            },
          },
          {
            kind: "full",
            slot: {
              media: { type: "image", src: "/media/henry-labs/70.avif" },
              alt: "Henry Labs website feature section for building, monetizing and optimizing agentic commerce",
            },
          },
        ],
      },
      {
        kind: "results",
        id: "results",
        heading: "In their own words.",
      },
      // Faaris's public Contra review, shared with the /call slider through
      // lib/testimonials.ts so the quote has one source. No heading: it sits
      // under the results block's heading as the result itself.
      {
        kind: "testimonial",
        id: "testimonial",
        quote: testimonials.henrylabs.quote,
        person: {
          name: testimonials.henrylabs.name,
          role: testimonials.henrylabs.role,
          company: testimonials.henrylabs.company,
          headshot: "/media/henry-labs/faaris-hussain.jpg",
        },
      },
      {
        kind: "media",
        id: "snapshot-work-wall",
        media: {
          kind: "full",
          aspect: "wide",
          slot: {
            media: { type: "image", src: "/media/henry-labs/68.avif" },
            alt: "Henry Labs brand posters, positioning and website screens shown as one work wall",
          },
        },
      },
      // Allowance figures: Philip Qiu's public LinkedIn posts.
      {
        kind: "afterLaunch",
        id: "after-launch",
        heading: "And this is where Henry Labs ended up.",
        paragraphs: [
          "Henry Labs now has a brand that **looks as serious as the infrastructure behind it**, a website that explains the product in the order buyers need it, and a design system its engineers build on directly.",
          "The website went live in May 2026, and the checkout and dashboard were built in-house from our designs. Henry Labs CEO Phil Qiu shared it with one line: \"**We wanted a landing page that actually feels like that future rather than explaining it.**\" By September, Henry Labs was powering Allowance (YC P26), which went from **9 to 90 stores in two weeks**. You can see the live site at henrylabs.ai.",
          "We work with AI and B2B SaaS teams on brand, web and product design, helping them look as credible as the product they have built.",
        ],
        cta: {
          text: "If you recognised Henry Labs' problem in your own company,",
          label: "book a call",
          href: "/call",
        },
      },
      {
        kind: "media",
        id: "snapshot-closing",
        media: {
          kind: "pair",
          aspect: "wide",
          slots: [
            {
              media: { type: "image", src: "/media/henry-labs/asset-1.avif" },
              alt: "Henry Labs mobile website and brand mark over the launch landscape",
            },
            {
              media: {
                type: "image",
                src: "/media/henry-labs/frame-2147244047.avif",
              },
              alt: "Henry Labs website use cases displayed on a laptop against an orange landscape",
            },
          ],
        },
      },
    ],
    faqHeading,
    faqs: pixelupFaq,
  },
  introMedia: [
    {
      kind: "full",
      aspect: "wide",
      slot: {
        media: { type: "image", src: "/media/henry-labs/64.avif" },
        alt: "Henry Labs wordmark over a blue and orange mountain landscape",
      },
    },
  ],
  sections: [
    {
      heading: "You do not hand checkout to a company you do not trust.",
      paragraphs: [
        "That is the real design problem with Henry Labs.",
        "A platform is trusting Henrylabs with the transaction, the customer data and a piece of its revenue. A nice logo was not going to be enough.",
        "The company needed to look as serious as the infrastructure it was building. So we learnt the product, mapped the category and built the identity from there.",
      ],
      media: [
        {
          kind: "full",
          aspect: "wide",
          slot: {
            media: { type: "image", src: "/media/henry-labs/65.avif" },
            alt: "Henry Labs positioning posters using the mountain imagery and angular brand mark",
          },
        },
        {
          kind: "full",
          aspect: "wide",
          slot: {
            media: { type: "image", src: "/media/henry-labs/66.avif" },
            alt: "Henry Labs execution layer positioning beside an illuminated shopping cart",
          },
        },
      ],
    },
    {
      heading: "Kill the redirect. Own the checkout.",
      paragraphs: [
        "Henry Labs takes a shopper from discovery to cart to payment without sending them to another website.",
        "That was the website story. Not a long explanation of commerce infrastructure.",
        "We wrote and designed the page around the actual flow: product data, universal cart, embedded checkout and the analytics that come after. The product is technical. The pitch did not need to be.",
      ],
      media: [
        {
          kind: "full",
          aspect: "wide",
          slot: {
            media: { type: "image", src: "/media/henry-labs/58.avif" },
            alt: "Henry Labs identity and positioning presented on a large conference screen",
          },
        },
        {
          kind: "full",
          aspect: "wide",
          slot: {
            media: {
              type: "image",
              src: "/media/henry-labs/frame-2147244046.avif",
            },
            alt: "Henry Labs website displayed on a laptop against a black and silver landscape",
          },
        },
      ],
    },
    {
      heading: "Nobody opens a dashboard to hunt for data.",
      paragraphs: [
        "Henrylabs' partners opened the product to answer three questions.",
        "How much did we sell? How much traffic came through? Who sent it?",
        "The old dashboard buried sales, traffic and referrals. We helped plan the roadmap and designed V1 around putting those answers first.",
      ],
      media: [
        {
          kind: "full",
          slot: {
            media: {
              type: "image",
              src: "/media/henry-labs/figjam-user-personas.png",
            },
            alt: "Henry Labs FigJam research board mapping partner and shopper personas",
            intrinsicSize: { width: 5594, height: 3062 },
          },
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/henry-labs/70.avif" },
            alt: "Henry Labs website feature section for building, monetizing and optimizing agentic commerce",
          },
        },
      ],
    },
    {
      heading: "The partner was not the shopper.",
      paragraphs: [
        "Partners wanted to know if Henrylabs was making them money.",
        "Shoppers wanted to buy something without thinking about the infrastructure making it possible.",
        "So we designed the dashboard for one job and the checkout for the other. The type, components and interaction rules stayed consistent, but the hierarchy changed with the user.",
      ],
      media: [
        {
          kind: "full",
          slot: {
            media: {
              type: "image",
              src: "/media/henry-labs/figjam-checkout-flow.png",
            },
            alt: "Henry Labs FigJam board mapping the audited checkout and shopper flows",
            intrinsicSize: { width: 5594, height: 3062 },
          },
        },
        {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/henry-labs/69.avif" },
            alt: "Henry Labs website call to action asking visitors to own their checkout",
          },
        },
      ],
    },
    {
      heading: "What we shipped",
      bullets: [
        "Brand identity and positioning",
        "Website copy, design and build",
        "GTM and brand assets",
        "Partner dashboard",
        "Consumer checkout",
        "Product roadmap and design system",
        "Motion and showcase video",
      ],
      media: [
        {
          kind: "full",
          aspect: "wide",
          slot: {
            media: { type: "image", src: "/media/henry-labs/68.avif" },
            alt: "Henry Labs brand posters, positioning and website screens shown as one work wall",
          },
        },
      ],
    },
  ],
  closing: {
    heading:
      "The brand got us in the door. The product became most of the job.",
    paragraphs: [
      "By the end, the website, dashboard and checkout finally looked like they came from the same company.",
      "Brand, website and product by PIXELUP LABS. 2026.",
    ],
    media: [
      {
        kind: "pair",
        aspect: "wide",
        slots: [
          {
            media: { type: "image", src: "/media/henry-labs/asset-1.avif" },
            alt: "Henry Labs mobile website and brand mark over the launch landscape",
          },
          {
            media: {
              type: "image",
              src: "/media/henry-labs/frame-2147244047.avif",
            },
            alt: "Henry Labs website use cases displayed on a laptop against an orange landscape",
          },
        ],
      },
    ],
  },
  endCta: {
    label: "Book a call",
    href: links.discoveryCall,
  },
  moreProjects: [
    { slug: "streamline", tags: "Branding, positioning & website design" },
    { slug: "fuseai", tags: "Branding, website & product design" },
  ],
  publication: {
    status: "published",
    publishedDate: "2026-08-17",
    updatedDate: "2026-11-23",
    blockers: [
      'Funding reads "Private": confirm a figure directly with Henry Labs before publishing one.',
      "Add two approved Slack reactions with names and roles.",
      "Confirm which dashboard and checkout screens can be public.",
      "Add a measurable result only if Henry Labs approves the claim.",
    ],
  },
};

// Answers the page's target prompt ("who designed FuseAI's brand"), so it
// leads the FuseAI FAQ ahead of the shared questions.
const fuseaiFaq: FaqItem = {
  q: "Who designed FuseAI's brand, website and product?",
  a: "PIXELUP LABS [rebranded](/blog/rebranding) FuseAI in 2026 with a new logo, and designed its website and product UI. The brand was ready for FuseAI's August launch 17 days after kickoff. The website (10+ pages) went live six weeks after the first design round, with the product UI days behind it. FuseAI's own team built the website in Framer and the product in code, and FuseAI reports free-to-paid trial conversion 20% higher since the redesign.",
};

// Copy: Growth/SEO-AEO/Article Writing Workspace/pipeline/drafts/fuseai-case-study.md
// (approved 2026-10-16). Saurav's quotes, the 20% and the customer-feedback
// line are his answers to our case-study questions in #fuseai-pixelup (10 and
// 12 Oct 2026), OK'd for use with his name.
const fuseai: CaseStudy = {
  slug: "fuseai",
  title: "We rebranded FuseAI for their next stage of growth.",
  metaTitle: "FuseAI Branding, Website & Product Design | Case Study",
  metaDescription:
    "PIXELUP LABS designed FuseAI's brand, website and product UI in 2026. The brand was launch-ready in 17 days. FuseAI reports 20% higher trial conversion.",
  info: {
    client: "FuseAI",
    year: "2026",
    // FuseAI's team built the site (Framer) and product (code), so design
    // disciplines only.
    involvement: [
      "Brand Identity",
      "Website Design",
      "Product Design",
      "Motion Design",
    ],
    industries: [{ label: "SaaS", slug: "saas" }],
    links: [{ label: "fuseai.com", href: "https://fuseai.com/" }],
  },
  description: [
    "PIXELUP LABS designed FuseAI's brand, website and product UI in 2026.",
    "FuseAI, a YC W25 AI sales platform, had one launch date and three things to redesign.",
    "The brand was ready on launch day, 17 days after kickoff. The website went live six weeks after the first design round, with the product UI days behind it.",
    "FuseAI now reports free-to-paid trial conversion 20% higher.",
  ],
  hero: {
    media: { type: "image", src: "/media/fuseai/logo-wall.avif" },
    alt: "FuseAI's two-stripe mark on a concrete wall",
  },
  story: {
    company: "FuseAI",
    statusBadge: "YC W25 · AI sales",
    headline: "We rebranded FuseAI for their next stage of growth.",
    // Founder backgrounds: FuseAI's YC company page, read 2026-10-16.
    summary:
      "FuseAI builds an **AI-native sales platform for modern revenue teams**, backed by Y Combinator (W25). Co-founder and CEO Saurav Bubber worked on GTM strategy and operations at Deel while it grew from $50M to $600M+ ARR. Co-founder and CTO Imogen Low co-founded Nwo.ai, later acquired by Growth Protocol.",
    // The 20% is Saurav's figure (12 Oct 2026). 6 weeks runs from the first
    // design round (27 Jul) to the website going live (9 Sep), as the sidebar
    // says; from kickoff (24 Jul) it's closer to seven, so never pair the two.
    highlights: [
      { value: "20%", label: "Higher free-to-paid trial conversion" },
      { value: "6 weeks", label: "Brand, website and product redesign" },
    ],
    blocks: [
      {
        kind: "context",
        id: "context",
        heading: "Why did FuseAI need a rebrand?",
        items: [
          {
            label: "Where FuseAI was",
            text: "FuseAI was heading into an August launch with a brand that wasn't ready for it. In Saurav Bubber's words: **\"We didn't have a design we liked.\"**",
          },
          {
            // 21 = the -vs-fuse pages in fuseai.com/sitemap.xml, 2026-10-16.
            label: "What FuseAI asks its buyers to do",
            text: "Switch. FuseAI wants revenue teams to replace the data, enrichment and outreach tools they already pay for with **one platform run by AI agents**. Its site runs head-to-head pages against 21 sales tools, Apollo and ZoomInfo among them.",
          },
          {
            label: "What they asked us for",
            text: "A brand refresh that could keep up with their growth, plus a website and the product restyled before launch. The brief came down to three references: **F1 feel, Granola warmth, Superhuman speed.**",
          },
          {
            label: "Why it mattered",
            text: "A sales team that switches platforms bets its quota on the new one. **Nobody makes that bet on a product that looks unfinished.**",
          },
        ],
      },
      // Mockups: Growth/Case studies/Fuse/visuals (Figma: Project showcase).
      // Logo first, then branding, then website and product. Each pair shares
      // one aspect ratio so the heights match.
      // The mark drawing itself on its construction grid: Arjun's refined
      // HTML/SVG loop (2026-10-20), embedded over its finished frame as the
      // still. It starts once 10% of it is in view, loops, and resets to its
      // first frame once it's fully out of view (Arjun, 2026-10-20).
      {
        kind: "media",
        id: "snapshot-logo",
        media: {
          kind: "full",
          slot: {
            media: {
              type: "image",
              src: "/media/fuseai/logo-grid-poster.png",
            },
            alt: "FuseAI's two-stripe mark drawing itself on its construction grid",
            intrinsicSize: { width: 1920, height: 1080 },
            embed: "/media/fuseai/logo-grid.html",
            embedPlayAt: 0.1,
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-stationery",
        media: {
          kind: "pair",
          slots: [
            {
              media: {
                type: "image",
                src: "/media/fuseai/business-cards.avif",
              },
              alt: "FuseAI business cards in mint and white",
              intrinsicSize: { width: 1080, height: 1350 },
            },
            {
              media: { type: "image", src: "/media/fuseai/tote.avif" },
              alt: "FuseAI tote bag reading 'Agentic AI for modern sales teams'",
              intrinsicSize: { width: 1074, height: 1342 },
            },
          ],
        },
      },
      {
        kind: "challenge",
        id: "challenge-touchpoints",
        index: "01",
        heading: "The brand system had to work across every touchpoint.",
        problem:
          "FuseAI's buyers meet the brand on the website, in sales and social assets, and then every day inside the product. **A rebrand that stops at the homepage** leaves everything else looking like the old company.",
        whyItMattered:
          "A rep who signs up from the new website and lands in an old-looking product meets two different companies. **And the free trial is where FuseAI turns a signup into a customer.**",
        whatWeDid:
          "We built one system and carried it everywhere: **a new logo system and app icon, colour tokens and type**, sales and social assets, and 10+ website pages. In the product, we restyled the existing flows, reworked onboarding with autofill and skippable steps, and designed the empty states and a dark mode. FuseAI's engineer built it in code from the product tokens we handed over.",
        outcome:
          "Since the redesign, Saurav reports better customer feedback and **free-to-paid trial conversion 20% higher**. New screens start from the same tokens, so the brand holds as FuseAI keeps shipping.",
      },
      {
        kind: "media",
        id: "snapshot-billboard",
        media: {
          kind: "full",
          aspect: "wide",
          slot: {
            media: { type: "image", src: "/media/fuseai/billboard.avif" },
            alt: "FuseAI 'Unified Revenue Engine' billboard",
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-posters",
        media: {
          kind: "pair",
          slots: [
            // Arjun's replacements (2026-10-20). #13 is trimmed 12px a side
            // to 1171x1548 so both posters share one shape and the pair's
            // heights match.
            {
              media: {
                type: "image",
                src: "/media/fuseai/poster-agentic.avif",
              },
              alt: "FuseAI 'Agentic' poster and a prospecting product poster on a subway platform",
              intrinsicSize: { width: 1171, height: 1548 },
            },
            {
              media: {
                type: "image",
                src: "/media/fuseai/poster-buying-signals.avif",
              },
              alt: "FuseAI 'Identify Buying Signals' poster",
              intrinsicSize: { width: 1171, height: 1548 },
            },
          ],
        },
      },
      {
        kind: "challenge",
        id: "challenge-adapt",
        index: "02",
        heading: "We adapted as the scope grew, and shipped it all in 6 weeks.",
        problem:
          "FuseAI needed a brand, a website and product UI, with a launch date already set. **Then the scope kept growing.** The website went from FuseAI's existing structure to 10+ pages, and the product picked up an onboarding rework, empty states and a dark mode.",
        whyItMattered:
          "Six weeks for a fixed scope is not the flex. **Six weeks while the scope keeps growing is.** FuseAI's own team was building the site and the product alongside us, so design couldn't be the thing they waited on.",
        whatWeDid:
          "We ran brand, website and product as overlapping tracks, with **the brand first, for launch day**. Pages went to FuseAI's Framer builder in batches, and new scope slotted into the next one.",
        outcome:
          "**The brand was ready on launch day**, 17 days after kickoff. The website went live six weeks after the first design round, the product UI a few days later.",
      },
      {
        kind: "media",
        id: "snapshot-signup",
        media: {
          kind: "pair",
          slots: [
            {
              media: {
                type: "image",
                src: "/media/fuseai/phone-homepage.avif",
              },
              alt: "FuseAI website hero on a phone",
              intrinsicSize: { width: 1238, height: 1548 },
            },
            {
              media: { type: "image", src: "/media/fuseai/laptop-login.avif" },
              alt: "FuseAI login screen on a laptop",
              intrinsicSize: { width: 1349, height: 1686 },
            },
          ],
        },
      },
      {
        kind: "results",
        id: "results",
        heading: "In their own words.",
      },
      // Saurav's answers to our three case-study questions, in order, from
      // one message (#fuseai-pixelup, 10 Oct 2026), minus the "before" answer
      // the context row quotes. "[PIXELUP LABS]" replaces his "pixel labs"
      // and "[higher]" his "hire". OK'd for use with his name on 12 Oct.
      {
        kind: "testimonial",
        id: "testimonial",
        quote:
          "[PIXELUP LABS] came and supported us building a high quality logo + brand + giving character to our website. Improved customer feedback and [higher] free to paid trial conversions on the product. Good creative judgement as a team with strong branding expertise.",
        person: {
          name: "Saurav Bubber",
          role: "Co-founder & CEO",
          company: "FuseAI",
          // The photo from his pinned Slack message on this page (Arjun, 2026-10-20).
          headshot: "/media/fuseai/saurav-bubber.png",
        },
      },
      // The subway billboard (#14) as a video mockup: Arjun's 2026-10-20
      // render, cropped to the scene (white border and shadow removed) and
      // re-encoded to H.264 with no audio; poster = first frame. The pinned
      // message is Saurav's 3 Sep 2026 Slack message about the animation
      // (#fuseai-pixelup), verbatim, with its real reactions; avatar cropped
      // from Arjun's capture.
      {
        kind: "media",
        id: "snapshot-closing",
        media: {
          kind: "full",
          slot: {
            media: {
              type: "video",
              src: "/media/fuseai/subway-billboard.mp4",
              poster: "/media/fuseai/subway-billboard-poster.jpg",
            },
            alt: "FuseAI's brand animation playing on a billboard above a subway escalator",
            intrinsicSize: { width: 1628, height: 916 },
            comment: {
              avatar: "/media/fuseai/saurav-bubber.png",
              name: "Saurav Bubber",
              org: "FuseAI",
              time: "Sep 3rd at 3:37 AM",
              mention: "Fahad",
              // Arjun, 2026-10-16: blur the mention on the page.
              blurMention: true,
              quote:
                "This is AMAZING - my favorite thing so far; Great work on this animation 🥳🥳🥳🥳",
              reactions: [
                { emoji: "🔥", count: 2 },
                { emoji: "❤️", count: 1 },
                { emoji: "🙌", count: 2, mine: true },
              ],
            },
          },
        },
      },
      {
        kind: "afterLaunch",
        id: "after-launch",
        heading: "And this is where FuseAI ended up.",
        paragraphs: [
          "FuseAI launched with the new brand, then shipped a website and a product that look like the same company. **FuseAI's own team built both**: the website in Framer, the product in code. We handed over the Figma files, product tokens and animation exports.",
          "**The 20% trial-conversion lift is FuseAI's own figure**, shared in October 2026.",
          "One thing we changed after FuseAI: when a client's team builds, **we agree build QA and export formats for each platform at kickoff**. Framer, the browser and the product each want animation in a different format, and that's cheaper to settle at kickoff than after the first export.",
          "If you need brand, website and product in four weeks with nothing traded off, nobody does that well, us included. We'll tell you on day one what ships for launch and what follows it. If your brand is already locked and you only need throughput, **a design subscription is cheaper**.",
          "PIXELUP LABS has shipped 35 projects for funded B2B and AI-native startups. Clients rate us 5.0 on Contra and 4.9 across four reviews on Clutch.",
          "Brand, website and product design by PIXELUP LABS, 2026.",
        ],
        cta: {
          text: "If you have a launch date and a brand that isn't ready for it,",
          label: "book a call",
          href: "/call",
        },
      },
    ],
    faqHeading,
    faqs: [fuseaiFaq, ...pixelupFaq],
  },
  sections: [],
  endCta: {
    label: "Book a call",
    href: links.discoveryCall,
  },
  moreProjects: [
    { slug: "henrylabs", tags: "Branding, website & product design" },
    { slug: "replay", tags: "Branding, web design & product design" },
  ],
  publication: {
    status: "published",
    publishedDate: "2026-10-16",
    updatedDate: "2026-11-23",
  },
};

// Answers the page's target prompt ("who designed Replay's brand"), so it
// leads the Replay FAQ ahead of the shared questions.
const replayFaq: FaqItem = {
  q: "Who designed Replay's brand and website?",
  a: "PIXELUP LABS designed Replay's brand and website from scratch in 2026, then built the site. Companies license their work data to Replay (replay.ai) and get paid, and Replay licenses the cleaned data to AI labs. After launch, Replay asked PIXELUP LABS to design its product too, and Replay's own team now runs the site. Founder and CEO Brendan Mahony, on X: \"Best agency I've ever worked with.\"",
};

// Copy: Replay (Sunsethq)/Case Study/Final/replay-case-study.md (draft,
// 2026-10-19), sources listed there. Brendan's quote is his public X reply to
// @dakshpixelup (15 Oct 2026). Media slots without `media` are placeholders
// until the mockups and videos land; each one's plan is in the comment above it.
const replay: CaseStudy = {
  slug: "replay",
  title: "We built Replay a brand that can be trusted at first glance.",
  metaTitle: "Replay Branding, Website & Product Design | Case Study",
  metaDescription:
    "PIXELUP LABS built Replay's brand and website from scratch, then designed its product. Replay's founder: \"Best agency I've ever worked with.\"",
  info: {
    client: "Replay",
    year: "2026",
    // No funding row (FuseAI precedent): the investors sit in the sidebar summary.
    // Arjun's list (2026-10-20). "Next.js", as on the homepage card.
    involvement: [
      "Branding",
      "Web Design",
      "Motion Design",
      "Next.js Development",
      "Product Design",
    ],
    industries: [{ label: "AI", slug: "ai" }],
    // replay.ai 308s to www.replay.ai, as on the homepage card.
    links: [{ label: "replay.ai", href: "https://www.replay.ai/" }],
  },
  description: [
    "PIXELUP LABS designed Replay's brand and website from scratch in 2026, then built the site.",
    "Companies license their work data to Replay (replay.ai) and get paid. Replay removes the personal details and licenses the data to AI labs. Companies have to trust Replay with that data, so it had to look established, not like another AI startup.",
    "After launch, Replay asked PIXELUP LABS to design its product too.",
    "Replay's founder, Brendan Mahony, on X: \"Best agency I've ever worked with.\"",
  ],
  // Mockups: Figma jfiQlmF7z1j3cq8BDFhuMT (Project showcase), section "Full
  // set" 1907:13435, frames 1-11 top to bottom, exported 2026-10-20 at 1x
  // (2920×1643 full width, 1440×1800 pairs). Videos: the four MP4s in
  // Replay (Sunsethq)/Case Study/Final, re-encoded H.264 CRF 25 (the 16:9
  // pair at 2560×1440 from their 4K masters).
  hero: {
    media: { type: "image", src: "/media/replay/billboard.avif" },
    alt: "Replay billboard on an office tower reading 'Fund growth by licensing the data you already have.', brand identity by PIXELUP LABS",
    intrinsicSize: { width: 2920, height: 1643 },
  },
  story: {
    company: "Replay",
    statusBadge: "AI data licensing",
    headline: "We built Replay a brand that can be trusted at first glance.",
    // Investors and run rate: Replay's Ashby postings (from 2026-07-20). The
    // run rate is Replay's claim and predates our kickoff (2026-07-28), so it's
    // attributed ("says") and never tied to our work. Founder line:
    // replay.ai/about, signed Founder & CEO.
    summary:
      "Replay turns companies' work data into **AI training data**, and pays the companies for it. It's backed by Floodgate, Afore, Ludlow and Hustle Fund, and says it went from $0 to a multi-eight-figure run rate in months. Founder and CEO Brendan Mahony is a repeat founder who sold one company and built Sunset, which has helped thousands of founders wind down their companies.",
    // No stat row: Arjun removed the two hero stats (2026-10-20).
    blocks: [
      {
        kind: "context",
        id: "context",
        heading: "Why did Replay need a new brand?",
        items: [
          {
            label: "Where Replay was",
            text: "Replay was just launching, with a new idea: get paid for data your company already has. **Nobody shares years of company data with a brand they don't trust.**",
          },
          {
            label: "What Replay asks companies to do",
            text: "Share years of emails, chats, tickets and code. Replay removes the personal details and licenses the cleaned data to AI labs. The company usually **gets paid up front, plus a cut of every license.**",
          },
          {
            label: "What they asked us for",
            text: "**A brand from scratch and a new website.** The site had to be built so Replay's own engineers could take it over.",
          },
          {
            label: "Why it mattered",
            text: "**When someone offers to pay you for your data, your first thought is \"what's the catch?\"** The brand had to make Replay look trustworthy at first glance.",
          },
        ],
      },
      // Frame 2: the wordmark constructed from its vector outline.
      {
        kind: "media",
        id: "snapshot-logo-loop",
        media: {
          kind: "full",
          aspect: "wide",
          slot: {
            media: {
              type: "video",
              src: "/media/replay/logo-loop.mp4",
              poster: "/media/replay/logo-loop-poster.jpg",
            },
            alt: "Replay's arch mark and serif wordmark drawn as vector outlines",
            // Every animation on this page starts when it reaches the screen.
            playOnView: true,
            loop: true,
          },
        },
      },
      // Frames 3 and 4. The phone was exported with its payout chart hidden;
      // the chart is redrawn over it from Figma layers 1907:10313/10323/10338
      // and replays their motion (2s timeline) on scroll-in.
      {
        kind: "media",
        id: "snapshot-engraving-payout",
        media: {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/replay/engraving.avif" },
              alt: "Replay poster pairing a Pegasus engraving with spreadsheet records, framed on a stone wall",
              intrinsicSize: { width: 1440, height: 1800 },
            },
            {
              media: { type: "image", src: "/media/replay/payout-phone.avif" },
              alt: "Replay homepage on a phone: what companies get paid, from $10K+ for under 25 people to $1M+ for 100+ people",
              intrinsicSize: { width: 1440, height: 1800 },
              chart: {
                // Figma 1907:10314/10322 and siblings: 19.1-wide frames with a
                // 3.05 white/30% inside stroke, dashed 12.19, square caps.
                brackets: { width: 19.14, stroke: 3.048, dash: 12.19, color: "rgb(255 255 255 / 0.3)" },
                columns: [
                  {
                    box: [311, 744.3, 256.3, 707.9],
                    at: 0.05,
                    label: { src: "/media/replay/payout-chart/label-1.png", box: [333.6, 769.5, 136, 43], at: 0.5572 },
                    caption: { src: "/media/replay/payout-chart/caption-1.png", box: [332, 1410.7, 160, 18] },
                    bar: { src: "/media/replay/payout-chart/bar-1.png", x: 330.2, width: 219, height: 34 },
                    bars: [
                      { y: 1301.9, at: 0.4378 },
                      { y: 1344.9, at: 0.3602 },
                    ],
                  },
                  {
                    box: [591.3, 744.3, 256.3, 707.9],
                    at: 0.297,
                    label: { src: "/media/replay/payout-chart/label-2.png", box: [614.1, 769.5, 167, 43], at: 1.0866 },
                    caption: { src: "/media/replay/payout-chart/caption-2.png", box: [611.9, 1410.7, 210, 18] },
                    bar: { src: "/media/replay/payout-chart/bar-2.png", x: 610.5, width: 219, height: 34 },
                    bars: [
                      { y: 1086.7, at: 0.9676 },
                      { y: 1129.7, at: 0.9142 },
                      { y: 1172.8, at: 0.8642 },
                      { y: 1215.8, at: 0.8146 },
                      { y: 1258.8, at: 0.7692 },
                      { y: 1301.9, at: 0.7264 },
                      { y: 1344.9, at: 0.6848 },
                    ],
                  },
                  {
                    box: [871.6, 744.3, 256.3, 707.9],
                    at: 0.5474,
                    label: { src: "/media/replay/payout-chart/label-3.png", box: [894.5, 769.5, 119, 43], at: 1.4362 },
                    caption: { src: "/media/replay/payout-chart/caption-3.png", box: [892.4, 1410.7, 177, 18] },
                    bar: { src: "/media/replay/payout-chart/bar-3.png", x: 890.7, width: 219, height: 34 },
                    bars: [
                      { y: 914.5, at: 1.3168 },
                      { y: 957.6, at: 1.2668 },
                      { y: 1000.6, at: 1.2222 },
                      { y: 1043.6, at: 1.1722 },
                      { y: 1086.7, at: 1.1226 },
                      { y: 1129.7, at: 1.0774 },
                      { y: 1172.8, at: 1.0278 },
                      { y: 1215.8, at: 0.984 },
                      { y: 1258.8, at: 0.9396 },
                      { y: 1301.9, at: 0.8962 },
                      { y: 1344.9, at: 0.8576 },
                    ],
                  },
                ],
              },
            },
          ],
        },
      },
      {
        kind: "challenge",
        id: "challenge-established",
        index: "01",
        heading: "Replay had to look established, not like another AI startup.",
        problem:
          "We showed Replay three different looks. It picked the one that felt like a bank: paper textures, calm and serious. **Then it asked us to make it about data, not money.**",
        whyItMattered:
          "Replay asks companies to trust it with years of their records. **When you're asking a company to license its data, looking like another AI startup works against you. Looking established works for you.**",
        whatWeDid:
          "We gave Replay a **classic serif logo**, the kind banks and archives use, and a **symbol of data passing through a frame**, like an official seal. The pages stay **paper-white, with one blue used sparingly** and a soft paper texture. Each font has one job: **STK Bureau Serif for headlines, Geist for reading, Geist Mono for labels.**",
        outcome:
          "The same look now runs across **the website, social banners, email templates and the product designs** in progress. Every rule is written down in **a brand guide we handed over.**",
      },
      // Frame 5, cropped in to a 2000-unit-wide window (x 444, y 207) so the
      // screen leads. Its blocks were exported as their own layers (each over
      // black and white, alpha recovered from the pair) and slide in up-left
      // along the 30° isometric axis (dy = dx·tan 30°), as if extending out of
      // the grid, inside the screen's right panel; the grain soft-lights over
      // them as in Figma, and the audience stays in front.
      {
        kind: "media",
        id: "snapshot-stage",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/replay/stage/base.avif" },
            alt: "Replay keynote stage reading 'We're setting the standard' beside a 3D Replay mark",
            intrinsicSize: { width: 2920, height: 1643 },
            layers: {
              clip: [1410, 217, 1131, 1214],
              from: { x: 300, y: 173 },
              duration: 0.7,
              moving: [
                { src: "/media/replay/stage/top-right.avif", box: [2218, 254, 323, 426], at: 0.08 },
                { src: "/media/replay/stage/cube.avif", box: [1472, 349, 1069, 1082], at: 0 },
                { src: "/media/replay/stage/bottom.avif", box: [1696, 1089, 780, 342], at: 0.16 },
                { src: "/media/replay/stage/bottom-right.avif", box: [2330, 1038, 211, 363], at: 0.24 },
              ],
              overlay: { src: "/media/replay/stage/grain.avif", box: [1465, 217, 1076, 1214], blend: "soft-light" },
              // Figma 1968:40, the updated people cut-out (2026-10-20).
              front: { src: "/media/replay/stage/audience.avif", box: [0, 1215, 2920, 428] },
            },
          },
        },
      },
      // Frames 6 and 7.
      {
        kind: "media",
        id: "snapshot-records-yield",
        media: {
          kind: "pair",
          slots: [
            {
              media: {
                type: "video",
                src: "/media/replay/records-illustration.mp4",
                poster: "/media/replay/records-illustration-poster.jpg",
              },
              alt: "Isometric stack of a company's records, code, documents, tickets and messages, totalling 25M+ records",
              intrinsicSize: { width: 1440, height: 1800 },
              playOnView: true,
              loop: true,
            },
            {
              media: { type: "image", src: "/media/replay/yield-poster.avif" },
              alt: "Replay street poster reading 'Yield on what you've already built.'",
              intrinsicSize: { width: 1440, height: 1800 },
            },
          ],
        },
      },
      {
        kind: "challenge",
        id: "challenge-website",
        index: "02",
        heading:
          "The website had to convince the whole C-suite on its own.",
        problem:
          "The person who finds Replay can't say yes alone. **They send the link around the leadership team, and each executive decides in seconds whether to trust it.**",
        whyItMattered:
          "The CFO wants to know **what Replay pays.** The lawyer wants to know **what data leaves the company, who's liable and who owns it afterward.**",
        whatWeDid:
          "The homepage builds up to the money: **what a company your size gets paid.** On the Data & Privacy page, we gave **each legal question its own tab.** Each tab shows a clear example, like an invoice email with the account number crossed out.",
        outcome:
          "**Replay's own team now runs the site and adds to it.** We built it and handed it over at launch. The homepage animation shows the kind of data Replay cleans: Slack threads, an inbox, code files, meeting transcripts and a contract PDF.",
      },
      // Frame 8: the homepage hero on a laptop. Brendan's public X reply is
      // pinned over its top right and types out on scroll. "PIXELUP LABS"
      // replaces his "Pixel" (Arjun, 2026-10-20).
      {
        kind: "media",
        id: "snapshot-laptop-hero",
        media: {
          kind: "full",
          aspect: "wide",
          slot: {
            media: {
              type: "video",
              src: "/media/replay/laptop-hero.mp4",
              poster: "/media/replay/laptop-hero-poster.jpg",
            },
            alt: "Replay homepage on a laptop: 'Fund growth by licensing the data you already have.'",
            playOnView: true,
            loop: true,
            // Avatar: Brendan's X profile photo, supplied by Arjun (2026-10-20).
            // Verified, posted 2026-10-15 13:12:47 UTC; views as of 2026-10-20
            // (api.fxtwitter.com). Refresh at publish. No action row (Arjun).
            comment: {
              variant: "x",
              avatar: "/media/replay/brendan-mahony-x.jpg",
              name: "Brendan Mahony",
              handle: "bmaho2211",
              verified: true,
              time: "Oct 15, 2026",
              datetime: "2026-10-15T13:12:47Z",
              stats: { views: 2947 },
              mention: "dakshpixelup",
              quote:
                "PIXELUP LABS nailed our brand + website + component library. Best agency I've ever worked with",
              href: "https://x.com/bmaho2211/status/2110720543313768555",
            },
          },
        },
      },
      // Frames 9 and 10. The signature plays once per scroll-in and rests
      // signed.
      {
        kind: "media",
        id: "snapshot-signature-valuation",
        media: {
          kind: "pair",
          slots: [
            {
              media: {
                type: "video",
                src: "/media/replay/signature.mp4",
                poster: "/media/replay/signature-poster.jpg",
              },
              alt: "Brendan Mahony's signature being written above 'Founder & CEO'",
              intrinsicSize: { width: 1440, height: 1800 },
              playOnView: true,
            },
            {
              media: { type: "image", src: "/media/replay/laptop-valuation.avif" },
              alt: "Replay on a laptop: 'Find out what your data is worth before you decide anything.'",
              intrinsicSize: { width: 1440, height: 1800 },
            },
          ],
        },
      },
      {
        kind: "results",
        id: "results",
        heading: "In their own words.",
      },
      // "PIXELUP LABS" replaces his "Pixel", without brackets (Arjun,
      // 2026-10-20). Title per replay.ai/about.
      {
        kind: "testimonial",
        id: "testimonial",
        quote:
          "PIXELUP LABS nailed our brand + website + component library. Best agency I've ever worked with.",
        person: {
          name: "Brendan Mahony",
          role: "Founder & CEO",
          company: "Replay",
          // Brendan's X profile photo, as on the pinned post.
          headshot: "/media/replay/brendan-mahony-x.jpg",
        },
        source: {
          label: "on X, 15 October 2026",
          href: "https://x.com/bmaho2211/status/2110720543313768555",
        },
      },
      // Frame 11: its ten posters, left to right, drifting across its paper
      // background (exported with the posters hidden). Posters re-exported
      // at 2x with their frame strokes off, then cropped 4px a side: the
      // 574.9×821.3 frames left a half-covered edge row that Figma filled
      // with canvas grey, which read as a stroke.
      {
        kind: "media",
        id: "snapshot-posters",
        media: {
          kind: "marquee",
          duration: 60,
          background: {
            media: { type: "image", src: "/media/replay/carousel-bg.avif" },
          },
          slots: [
            "Replay billboard reading 'Yield on what you've already built.'",
            "Replay mark poster: 'Real data, verified'",
            "Replay sign in a dark lobby",
            "Replay mark pressed into a blue wax seal",
            "Station poster reading 'Data has quietly become an asset.'",
            "Replay business cards",
            "Replay binders labelled for code, sales conversations and product logs",
            "Replay data license agreement in a folder and envelope",
            "Replay app icon on a phone lock screen",
            "Replay postage stamp",
          ].map((alt, index) => ({
            media: {
              type: "image" as const,
              src: `/media/replay/poster-${String(index + 1).padStart(2, "0")}.avif`,
            },
            alt,
            intrinsicSize: { width: 1142, height: 1635 },
          })),
        },
      },
      {
        kind: "afterLaunch",
        id: "after-launch",
        heading: "And this is where Replay ended up.",
        // Concise, no sales pitch, one Book a call at the end (Arjun, 2026-10-20).
        paragraphs: [
          "Replay's brand rules live on **a simple website, not a PDF**: logos, colours, fonts, email templates, and **files that AI coding tools can read.**",
          "After launch, Replay asked us to **design its product too**, starting with **a component library.** Replay's engineers build it, and the work is ongoing.",
          "Replay chose its name and wrote its own copy. We **designed the brand, built the site, and are now designing the product.**",
          "Branding, web design, motion design, Next.js development and product design by PIXELUP LABS, 2026.",
        ],
        // An inline link to the /call page, no email field (Arjun, 2026-10-20).
        cta: {
          text: "Want to talk about your own brand?",
          label: "Book a call",
          href: "/call",
        },
      },
    ],
    faqHeading,
    // "How long does a typical engagement take?" is left off this page only
    // (approved in the brief, Varick precedent).
    faqs: [
      replayFaq,
      ...pixelupFaq.filter(
        (item) => item.q !== "How long does a typical engagement take?",
      ),
    ],
  },
  sections: [],
  moreProjects: [
    { slug: "fuseai", tags: "Branding, website & product design" },
    { slug: "henrylabs", tags: "Branding, website & product design" },
  ],
  // Published 2026-10-20 on Arjun's call, ahead of Brendan's review. Still
  // open: Brendan's OK on poster 6 (his email and phone number), his review of
  // the page, Replay's STK Bureau Serif licence, and refreshing the X views.
  publication: {
    status: "published",
    publishedDate: "2026-10-20",
    updatedDate: "2026-11-23",
  },
};

const ctgtFaq: FaqItem = {
  q: "Who designed CTGT's brand and website?",
  a: "PIXELUP LABS designed CTGT's brand and website in 2025 and 2026, and built the site in Webflow. CTGT is a YC F24 applied interpretability lab that sells AI governance to regulated companies. The homepage went live for CTGT's launch on 16 December 2025.",
};

// Copy: Growth/SEO-AEO/Article Writing Workspace/pipeline/drafts/ctgt-case-study.md
// (first draft, 2026-11-03), sources and open calls listed there. The copy
// audit comes later (Arjun, 2026-11-03). No client quote yet, so no
// testimonial block. Mockups: Figma jfiQlmF7z1j3cq8BDFhuMT (Project
// showcase), section "Final Set" 2423:13962, frames top to bottom, exported
// 2026-11-03 at 1x (2920×1643 full width, 1438×1800 and 1440×1558 pairs).
const ctgt: CaseStudy = {
  slug: "ctgt",
  title: "We made CTGT a brand banks can trust.",
  metaTitle: "CTGT Branding, Website & Motion Design | Case Study",
  metaDescription:
    "PIXELUP LABS designed CTGT's brand and website for the banks and insurers it sells to, and built it in Webflow, live for CTGT's December 2025 launch.",
  info: {
    client: "CTGT",
    year: "2025–2026",
    // No funding row (FuseAI precedent): the round sits in the sidebar summary.
    involvement: ["Branding", "Web Design", "Motion Design", "Webflow Development"],
    industries: [{ label: "AI", slug: "ai" }],
    links: [{ label: "ctgt.ai", href: "https://www.ctgt.ai/" }],
  },
  description: [
    "PIXELUP LABS designed CTGT's brand identity and website in 2025 and 2026, and built the site in Webflow.",
    "CTGT sells AI governance to banks, insurers and other regulated companies. Its buyers check the website after a warm intro, so the brand had to pass that check.",
    "The homepage went live for CTGT's launch on 16 December 2025.",
  ],
  // Frame 1: the brand board.
  hero: {
    media: { type: "image", src: "/media/ctgt/hero.avif" },
    alt: "CTGT brand board: the Switzer type specimen, the CTGT mark, a colour bar and the website on a wall display, brand identity by PIXELUP LABS",
    intrinsicSize: { width: 2920, height: 1643 },
  },
  story: {
    company: "CTGT",
    statusBadge: "YC F24 · Enterprise AI",
    headline: "We made CTGT a brand banks can trust.",
    // CTGT's own announcement (ctgt.ai/research/ctgt-raises-7-6m, dated
    // 2025-02-20) names the $7.6M and the backers; press reported $7.2M, so
    // the figure is attributed ("says"). Founders: Business Insider, 2025-02-20.
    summary:
      "CTGT is an **applied interpretability lab**. Its policy engine holds any AI model to a company's own rules, for banks, insurers and other regulated businesses. CTGT says it has **raised $7.6M from Gradient, General Catalyst and Y Combinator**. Cyril Gorlla (CEO) and Trevor Tuttle founded it in 2024, out of UC San Diego.",
    // No stat row (Arjun, 2026-11-03).
    blocks: [
      {
        kind: "context",
        id: "context",
        heading: "Why did CTGT need a new brand?",
        items: [
          {
            label: "Where CTGT was",
            text: "CTGT sells to CIOs at regulated companies through warm intros. **After the intro, a second decision-maker checks the website.** CTGT told us deals were decided there.",
          },
          {
            label: "What CTGT asks its buyers to do",
            text: "Put CTGT between their AI models and their customers, **with an audit trail a regulator can read.**",
          },
          {
            label: "What they asked us for",
            text: "**A new brand and website**, live for CTGT's December launch.",
          },
          {
            label: "Why it mattered",
            text: "**A bank won't run AI it can't audit**, or trust a vendor whose website looks unfinished.",
          },
        ],
      },
      // Frame 2: the mark's construction grid.
      {
        kind: "media",
        id: "snapshot-logo-construction",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/ctgt/logo-construction.avif" },
            alt: "Construction grid for the CTGT mark, a faceted outline with its anchor points and corner radius",
            intrinsicSize: { width: 2920, height: 1643 },
          },
        },
      },
      // Frame 3.
      {
        kind: "media",
        id: "snapshot-billboard",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/ctgt/billboard.avif" },
            alt: "CTGT street billboard reading 'Experience the next evolution of AI governance' over a misty mountain range",
            intrinsicSize: { width: 2920, height: 1526 },
          },
        },
      },
      {
        kind: "challenge",
        id: "challenge-second-buyer",
        index: "01",
        heading: "CTGT had to pass the second buyer's check without naming its customers.",
        problem:
          "Regulated customers rarely let vendors show their logo. **So CTGT couldn't lean on a logo wall.**",
        whyItMattered:
          "The reviewer usually sits in risk, compliance or IT, **looking for a reason to say no.** Most AI startups pile on proof. CTGT had to look serious with less.",
        whatWeDid:
          "We showed three directions and chose the calmest: **light, landscapes and precise type**, closer to a research institute than a startup. In place of customer logos, we used proof CTGT could publish: **named endorsements, press logos and sourced benchmarks.** \"Contact us\" became **an application for partnership**, for company emails only.",
        outcome:
          "The homepage went live on **16 December 2025**, CTGT's launch day. **The full site and brand book followed** in CTGT's own Webflow account.",
      },
      // Frames 4a and 4b. The insurance case study is CTGT's own, still
      // public on ctgt.ai/industries/insurance (checked 2026-11-03).
      {
        kind: "media",
        id: "snapshot-phone-case-study",
        media: {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/ctgt/phone-home.avif" },
              alt: "CTGT homepage on a phone: 'The deterministic layer for frontier intelligence' with View the Research and Deploy the Platform buttons",
              intrinsicSize: { width: 1438, height: 1800 },
            },
            {
              media: { type: "image", src: "/media/ctgt/insurance-case-study.avif" },
              alt: "CTGT case study card over a lake: 'How a Lloyd's-backed, Inc. 5000 InsurTech scaled AI powered underwriting with CTGT'",
              intrinsicSize: { width: 1438, height: 1800 },
            },
          ],
        },
      },
      // Frame 5.
      {
        kind: "media",
        id: "snapshot-posters",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/ctgt/posters.avif" },
            alt: "Three CTGT posters on a wall: enforce policies automatically, fix violations in real time, keep an audit trail for every AI decision",
            intrinsicSize: { width: 2920, height: 1643 },
          },
        },
      },
      {
        kind: "challenge",
        id: "challenge-legible",
        index: "02",
        heading: "The product had to make sense to executives who aren't ML researchers.",
        problem:
          "CTGT changes how a model behaves **without retraining it or rewriting prompts.** Most buyers can't picture that.",
        whyItMattered:
          "A CIO has to explain the purchase to a board. **If they can't draw where CTGT sits in the stack, they can't buy it.**",
        whatWeDid:
          "We built a **policy engine animation**: a bad answer flagged, then corrected, side by side. When analytics showed visitors gave it under five seconds, **we cut it to the part that mattered.** The architecture became one stack, **policies, then CTGT, then the model, then the output**: change the policy and the model follows. Industry pages run **challenge, solution, then ROI.**",
        outcome:
          "At handoff, the homepage led with research, not a demo button: **\"View the Research\" was the primary call to action.** CTGT's team now runs the site itself.",
      },
      // Frame 6.
      {
        kind: "media",
        id: "snapshot-kiosk",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/ctgt/kiosk.avif" },
            alt: "CTGT street kiosk showing a baseline AI answer beside a policy-corrected one, titled 'Automated enforcement & remediation'",
            intrinsicSize: { width: 2920, height: 1643 },
          },
        },
      },
      // Frames 7a and 7b: the two diagrams from challenge 02.
      {
        kind: "media",
        id: "snapshot-diagrams",
        media: {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/ctgt/policy-as-code.avif" },
              alt: "CTGT policy-as-code diagram: policy documents feed the CTGT Policy Engine, over the models and cloud guardrails, to the output",
              intrinsicSize: { width: 1440, height: 1558 },
            },
            {
              media: { type: "image", src: "/media/ctgt/audit-trail.avif" },
              alt: "CTGT audit-trail diagram: a model answer checked against an organisation policy and five sub-policies, each one passed",
              intrinsicSize: { width: 1440, height: 1558 },
            },
          ],
        },
      },
      // Frame 8.
      {
        kind: "media",
        id: "snapshot-billboards",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/ctgt/billboards.avif" },
            alt: "Two CTGT billboards on a green wall: 'CTGT is real time infrastructure for controllable AI' and 'Frontier level accuracy and reliability'",
            intrinsicSize: { width: 2920, height: 1643 },
          },
        },
      },
      // Frame 9.
      {
        kind: "media",
        id: "snapshot-monitor",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/ctgt/monitor.avif" },
            alt: "CTGT homepage on a desktop monitor, set in a dark mountain landscape",
            intrinsicSize: { width: 2920, height: 1643 },
          },
        },
      },
      {
        kind: "afterLaunch",
        id: "after-launch",
        heading: "And this is where CTGT ended up.",
        paragraphs: [
          "CTGT left with **a brand book, logo rules, a sales deck, social banners** and Loom walkthroughs for its Webflow site.",
          "**The logo runs in dark green-black (#17201B), pure black only on its own.** Months later, CTGT's team was still checking the guide.",
          "CTGT kept its name and wrote the final copy. We **designed the brand, built the site and made the motion.**",
          "We work founder to founder. If your rebrand needs a steering committee, a larger firm fits better.",
          "Branding, web design, motion design and Webflow development by PIXELUP LABS, 2025–2026.",
        ],
        cta: {
          text: "If your buyers check your website before they take the call,",
          label: "book a call",
          href: "/call",
        },
      },
    ],
    faqHeading,
    faqs: [ctgtFaq, ...pixelupFaq],
  },
  sections: [],
  moreProjects: [
    { slug: "replay", tags: "Branding, website & product design" },
    { slug: "fuseai", tags: "Branding, website & product design" },
  ],
  // Published 2026-11-05: Arjun cleared the copy audit and the client's OK.
  // The homepage card and the /case-studies row link here.
  publication: {
    status: "published",
    publishedDate: "2026-11-05",
    updatedDate: "2026-11-23",
    blockers: ["No client quote yet; ask Cyril or Ethan for a dated line."],
  },
};

const autumnFaq: FaqItem = {
  q: "Who designed Autumn's brand and website?",
  a: "PIXELUP LABS designed Autumn's brand and website in 2026, and built the site in Next.js. Autumn (YC S25) is open-source billing infrastructure on top of Stripe, used by Mintlify, Firecrawl and Resend. Autumn's team merged the code into its own repository and runs the site.",
};

// Copy: Growth/SEO-AEO/Article Writing Workspace/pipeline/drafts/autumn-case-study.md
// (first draft 2026-11-03, cut about 20% with no stat row, as on CTGT), sources
// and open calls listed there. No client quote yet, so no testimonial block.
// Mockups: Figma 7X9laycCOMAeyyJnDVtR2b (Drafts), node 2003:2, exported
// 2026-11-03: the three 1920×1080 frames at 1.5x (2880×1620), the placed
// images at 1x (their source size).
const autumn: CaseStudy = {
  slug: "autumn",
  title: "We gave Autumn a brand engineers remember.",
  metaTitle: "Autumn Branding, Website & Motion Design | Case Study",
  metaDescription:
    "PIXELUP LABS designed Autumn's brand and website and built it in Next.js. Autumn (YC S25) merged the code into its own open-source repository.",
  info: {
    client: "Autumn",
    year: "2026",
    // No funding row: only aggregators report Autumn's rounds.
    involvement: ["Branding", "Web Design", "Motion Design", "Next.js Development"],
    industries: [
      { label: "Developer tools", slug: "developer-tools" },
      { label: "Fintech", slug: "fintech" },
    ],
    links: [{ label: "useautumn.com", href: "https://useautumn.com/" }],
  },
  description: [
    "PIXELUP LABS designed Autumn's brand and website in 2026, and built the site in Next.js.",
    "Autumn is open-source billing infrastructure for AI startups, and its buyers are engineers. The brand had to work at favicon size and read in one scroll.",
    "Autumn merged the code into its own open-source repository and runs the site itself.",
  ],
  // Frame autumn-02.
  hero: {
    media: { type: "image", src: "/media/autumn/monitor.avif" },
    alt: "Autumn homepage on a studio monitor: 'The drop-in billing layer for AI startups', brand identity and website by PIXELUP LABS",
    intrinsicSize: { width: 2880, height: 1620 },
  },
  story: {
    company: "Autumn",
    statusBadge: "YC S25 · Billing infrastructure",
    headline: "We gave Autumn a brand engineers remember.",
    // YC profile (S25, founder bio), TechCrunch 2025-09-15 (Demo Day list), and
    // the customer logos on useautumn.com (2026-11-03).
    summary:
      "Autumn is **open-source billing infrastructure** on top of Stripe: usage-based billing and credits behind one API. It's backed by **Y Combinator (S25)**, and TechCrunch named it one of the most sought-after startups at YC's September 2025 Demo Day. **Mintlify, Firecrawl and Resend** run on it. CEO Ayush Rodrigues was a product manager at Checkout.com.",
    // No stat row (Arjun, 2026-11-03, on CTGT).
    blocks: [
      {
        kind: "context",
        id: "context",
        heading: "Why did Autumn need a new brand?",
        items: [
          {
            label: "Where Autumn was",
            text: "Hundreds of AI apps already ran on Autumn. **Its leaf logo lost detail at small sizes**, and the brand lagged the infrastructure.",
          },
          {
            label: "What Autumn asks its buyers to do",
            text: "Hand their pricing and billing, **which means their revenue**, to Autumn instead of building it in-house.",
          },
          {
            label: "What they asked us for",
            text: "**A brand and website sprint**: a new identity, a new website, and the code.",
          },
          {
            label: "Why it mattered",
            text: "**Engineers don't run revenue through a tool that looks like a side project.**",
          },
        ],
      },
      {
        kind: "media",
        id: "snapshot-torii-icon",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/autumn/torii-icon.avif" },
            alt: "Autumn torii-gate icon glowing between pink and purple light beams",
            intrinsicSize: { width: 1920, height: 1080 },
          },
        },
      },
      {
        kind: "challenge",
        id: "challenge-favicon",
        index: "01",
        heading: "Autumn's logo had to work at favicon size.",
        problem:
          "The old leaf mark lost detail as it shrank, **and leaned on colour to work.**",
        whyItMattered:
          "Developers meet Autumn as a small mark: **a browser tab, a GitHub avatar, a docs sidebar.** That's where an infrastructure brand earns trust.",
        whatWeDid:
          "We explored line, torii gate, pixel and abstract leaf marks. **We kept the leaf the team loved and rebuilt it as a simple abstract form.** At small sizes, the background drops and the mark stands alone.",
        outcome:
          "The mark was **locked in a single review**, and ships in the brand guide with sizing rules.",
      },
      {
        kind: "media",
        id: "snapshot-leaf-socials",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/autumn/leaf-socials.avif" },
            alt: "Autumn's leaf mark on a social post, between posts reading 'Webhooks Handled' and 'Credits, limits and usage billing.'",
            intrinsicSize: { width: 2202, height: 1070 },
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-stop-rebuilding",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/autumn/stop-rebuilding-billing.avif" },
            alt: "Autumn poster reading 'Stop rebuilding billing' beside a stack of autumn.ts code windows",
            intrinsicSize: { width: 1920, height: 1080 },
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-code",
        media: {
          kind: "pair",
          aspect: "wide",
          slots: [
            {
              media: { type: "image", src: "/media/autumn/code-stack.avif" },
              alt: "Stack of autumn.ts code windows checking whether a user can access a feature",
            },
            {
              media: { type: "image", src: "/media/autumn/api-tabs-poster.avif" },
              alt: "Autumn's attach, check and track API tabs under a 'Stop rebuilding billing' headline",
            },
          ],
        },
      },
      {
        kind: "challenge",
        id: "challenge-one-scroll",
        index: "02",
        heading: "Autumn's brand had to be bold and still read in one scroll.",
        problem:
          "Autumn wanted to be remembered: dark, retro, neon. **It also wanted no clutter.**",
        whyItMattered:
          "An engineer evaluating billing scans for **pricing models, the API and proof of scale.** Bold isn't the risk. Bold that gets between the buyer and the docs is.",
        whatWeDid:
          "We merged three directions into one: **Japanese retro tech, neon on dark, straight lines and dither textures.** We chose the spacious layout and **removed the scroll hijack.** Developers get **a copy-to-terminal install command**; buyers get the logo wall, a SOC 2 Type 2 highlight and a production-scale section. We built it in **Next.js**, the way Autumn's engineers work.",
        outcome:
          "**Autumn merged our code into its own open-source repository** and ships on it.",
      },
      {
        kind: "media",
        id: "snapshot-homepage",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/autumn/homepage.avif" },
            alt: "Autumn homepage with a pixel-art city, an autumn.config.ts code window and 'The drop-in billing layer for AI startups'",
            intrinsicSize: { width: 2048, height: 1152 },
          },
        },
      },
      // Frame autumn-01.
      {
        kind: "media",
        id: "snapshot-api-tabs",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/autumn/api-tabs.avif" },
            alt: "Autumn website section: attach, check and track tabs with the code for each step, over a dithered landscape",
            intrinsicSize: { width: 2880, height: 1620 },
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-crt",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/autumn/crt-problem.avif" },
            alt: "Autumn homepage on a CRT monitor, surrounded by Slack and GitHub messages about billing bugs",
            intrinsicSize: { width: 2221, height: 1031 },
          },
        },
      },
      // Frame autumn-03.
      {
        kind: "media",
        id: "snapshot-laptop",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/autumn/laptop.avif" },
            alt: "Autumn homepage on a laptop against a dark pegboard wall",
            intrinsicSize: { width: 2880, height: 1620 },
          },
        },
      },
      {
        kind: "afterLaunch",
        id: "after-launch",
        heading: "And this is where Autumn ended up.",
        paragraphs: [
          "Autumn left with **a brand guide, the logo suite, a dev handoff file**, the animations and the Next.js code.",
          "We wrote the first draft of the copy; **Autumn's team finalised it.** We **designed the brand and the site, built it and made the motion.**",
          "If your brand is already locked and you only need throughput, a design subscription is cheaper.",
          "Branding, web design, motion design and Next.js development by PIXELUP LABS, 2026.",
        ],
        cta: {
          text: "If engineers are your buyers and your brand isn't keeping up,",
          label: "book a call",
          href: "/call",
        },
      },
    ],
    faqHeading,
    faqs: [autumnFaq, ...pixelupFaq],
  },
  sections: [],
  moreProjects: [
    { slug: "replay", tags: "Branding, website & product design" },
    { slug: "fuseai", tags: "Branding, website & product design" },
  ],
  // Published 2026-11-05: Arjun cleared the copy audit and the client's OK.
  // The homepage card and the /case-studies row link here.
  publication: {
    status: "published",
    publishedDate: "2026-11-05",
    updatedDate: "2026-11-23",
    blockers: ["No client quote yet; ask Ayush for a dated line."],
  },
};

const zenactFaq: FaqItem = {
  q: "Who designed Zenact's brand and website?",
  a: "PIXELUP LABS designed Zenact's brand and website in 2025 and 2026, and built the site in Webflow. Zenact builds an AI QA engineer that tests iOS, Android and web apps from plain-English instructions. Its site labels SOC 2 as in progress, and Zenact's own team runs it.",
};

// Copy: Growth/SEO-AEO/Article Writing Workspace/pipeline/drafts/zenact-case-study.md
// (first draft 2026-11-03, cut about 20% with no stat row, as on CTGT), sources
// and open calls listed there. No client quote yet, so no testimonial block.
// Mockups: the photos on Daksh's X posts 2042245174827598108 (2026-04-09),
// 2047211832650379383 (2026-04-23) and 2057833012998644085 (2026-05-22),
// pulled through Apify on 2026-11-03 at full size. The second post's
// Streamline, Autumn and Valley shots are left out, and its monitor shot
// repeats in the third post. In their place (Arjun, 2026-11-03): the hero,
// Write Tests and FAQ sections from post 2044857553222553824 (its two
// enterprise-section shots repeat the enterprise mockup, so they're out; so
// is the single render on post 2040140910458294586), plus the mark from
// post 2021881015955026420. 4K photos downscaled to 2880×1620.
const zenact: CaseStudy = {
  slug: "zenact",
  title: "We made Zenact look ready for enterprise.",
  metaTitle: "Zenact Branding, Website & Motion Design | Case Study",
  metaDescription:
    "PIXELUP LABS designed Zenact's brand and website and built it in Webflow, so an AI QA product earns engineering leaders' trust before naming customers.",
  info: {
    client: "Zenact",
    year: "2025–2026",
    // No funding row: Zenact hasn't announced a round.
    involvement: ["Branding", "Web Design", "Motion Design", "Webflow Development"],
    industries: [{ label: "Developer tools", slug: "developer-tools" }],
    links: [{ label: "zenact.ai", href: "https://www.zenact.ai/" }],
  },
  description: [
    "PIXELUP LABS designed Zenact's brand and website in 2025 and 2026, and built the site in Webflow.",
    "Zenact sells AI QA testing to engineering leaders, and it went to market before it could name its pilot customers. The brand had to earn trust without them.",
    "Zenact's own team now runs the site.",
  ],
  hero: {
    media: { type: "image", src: "/media/zenact/monitor.avif" },
    alt: "Zenact homepage on a studio monitor: 'Your entire product, tested for you.', brand identity and website by PIXELUP LABS",
    intrinsicSize: { width: 2880, height: 1620 },
  },
  story: {
    company: "Zenact",
    statusBadge: "AI QA testing",
    headline: "We made Zenact look ready for enterprise.",
    // zenact.ai (fetched 2026-11-03) and Tracxn (founders, Bengaluru, 2025).
    summary:
      "Zenact builds **an AI QA engineer**: agents that test iOS, Android and web apps from plain-English instructions, on every pull request and release. Srinivas Devaki and Renushri Rawat founded it in Bengaluru in 2025.",
    // No stat row (Arjun, 2026-11-03, on CTGT).
    blocks: [
      {
        kind: "context",
        id: "context",
        heading: "Why did Zenact need a brand?",
        items: [
          {
            label: "Where Zenact was",
            text: "Zenact was going to market with pilots at large consumer apps it couldn't name yet, **aiming at US engineering buyers.**",
          },
          {
            label: "What Zenact asks its buyers to do",
            text: "Let AI agents test every release before users see it. **Tests are written in plain English, not code.**",
          },
          {
            label: "What they asked us for",
            text: "**A brand identity and a website**: a homepage, pricing, a blog and a demo, built in Webflow.",
          },
          {
            label: "Why it mattered",
            text: "**A VP of Engineering won't let an unknown tool sign off a release.** Zenact had to look production-grade before it had the logos.",
          },
        ],
      },
      // The mark, from Daksh's post 2021881015955026420 (2026-02-12).
      {
        kind: "media",
        id: "snapshot-logo",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/zenact/logo.avif" },
            alt: "The Zenact mark: stacked orange bars of different lengths on black",
            intrinsicSize: { width: 2400, height: 1260 },
          },
        },
      },
      {
        kind: "challenge",
        id: "challenge-trust",
        index: "01",
        heading: "Zenact had to earn enterprise trust before it could name its customers.",
        problem: "Pilot customers couldn't be named. **SOC 2 was still in progress.**",
        whyItMattered:
          "Engineering buyers check security and procurement answers first. **Overclaiming is the fastest way to lose them.**",
        whatWeDid:
          "We gave Zenact **a technical identity**: a mark of stacked orange bars, BDO Grotesk headlines, Geist for reading and **one orange used sparingly.** Then we built trust in words, not logos: **eight enterprise capabilities** and a security band. **SOC 2 is labelled in progress, because it is.** Proof is six early-adopter quotes and only approved logos.",
        outcome: "**Every claim on the live site can be checked.**",
      },
      {
        kind: "media",
        id: "snapshot-enterprise",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/zenact/enterprise-section.avif" },
            alt: "Zenact's 'Production-grade QA on day one' enterprise section, with the site on a phone in a tall display",
            intrinsicSize: { width: 2880, height: 1620 },
          },
        },
      },
      // The FAQ, built from sales objections. From post 2044857553222553824.
      {
        kind: "media",
        id: "snapshot-faq",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/zenact/faq-section.avif" },
            alt: "Zenact's FAQ section: pricing, getting started, data security, integrations, own cloud or AI accounts, and support",
            intrinsicSize: { width: 2816, height: 1624 },
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-brand-applications",
        media: {
          kind: "pair",
          aspect: "wide",
          slots: [
            {
              media: { type: "image", src: "/media/zenact/subway-poster.avif" },
              alt: "Zenact poster in a subway station reading 'Your entire product, tested for you.'",
            },
            {
              media: { type: "image", src: "/media/zenact/hoodie.avif" },
              alt: "Black hoodie with the orange zenact wordmark and stacked orange bars on the sleeves",
            },
          ],
        },
      },
      {
        kind: "challenge",
        id: "challenge-three-seconds",
        index: "02",
        heading: "An unfamiliar product had to make sense in three seconds.",
        problem:
          "An AI agent testing an app from plain English is new to most buyers. **Zenact wanted the hero to land in three seconds.**",
        whyItMattered:
          "Zenact sells through demos. **Nobody books a demo for something they can't picture.**",
        whatWeDid:
          "We cut the homepage to **three sections that follow the product: Write Tests, Automate, Get Reports.** The hero is a phone running the agent, each step labelled as it happens. The demo shows **what the AI does, what it's thinking, then the report.** Off-screen animations pause, and the heaviest ones became video.",
        outcome:
          "Zenact's team runs the site in Webflow. **We've reused the three-section layout on later projects.**",
      },
      // The hero and the Write Tests section, from post 2044857553222553824.
      {
        kind: "media",
        id: "snapshot-hero-section",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/zenact/hero-section.avif" },
            alt: "Zenact homepage hero: 'Your entire product, tested for you.' with a Book a Demo button",
            intrinsicSize: { width: 2890, height: 1778 },
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-write-tests-section",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/zenact/write-tests-section.avif" },
            alt: "Zenact's Write Tests section, 'Everyone can Own Quality', with tabs for Write Tests, Automate and Get Reports",
            intrinsicSize: { width: 2762, height: 1608 },
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-write-tests",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/zenact/phone-write-tests.avif" },
            alt: "Zenact's Write Tests section, 'Everyone can Own Quality', on a phone beside the headline 'Your entire product, tested for you.'",
            intrinsicSize: { width: 2880, height: 1620 },
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-devices",
        media: {
          kind: "pair",
          aspect: "wide",
          slots: [
            {
              media: { type: "image", src: "/media/zenact/phone-built-for-scale.avif" },
              alt: "Hand holding a phone showing Zenact's 'Built for Scale, Security, and Speed' section",
            },
            {
              media: { type: "image", src: "/media/zenact/tablet.avif" },
              alt: "Zenact website on a tablet resting on an orange chair, under 'Production-grade QA on day one'",
            },
          ],
        },
      },
      {
        kind: "media",
        id: "snapshot-laptop-wordmark",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/zenact/laptop-wordmark.avif" },
            alt: "Laptop showing the orange zenact wordmark across the footer of Zenact's website",
            intrinsicSize: { width: 1920, height: 1080 },
          },
        },
      },
      {
        kind: "afterLaunch",
        id: "after-launch",
        heading: "And this is where Zenact ended up.",
        paragraphs: [
          "Zenact left with **brand guidelines, a handoff file, about ten animations and the demo video**, plus the Webflow site.",
          "Zenact kept its name and wrote its own copy. We **designed the brand and the site, built it and made the motion.**",
          "If your strategy is done and you only need pages built, a freelancer is cheaper and faster.",
          "Branding, web design, motion design and Webflow development by PIXELUP LABS, 2025–2026.",
        ],
        cta: {
          text: "If your buyers need proof you don't have yet,",
          label: "book a call",
          href: "/call",
        },
      },
    ],
    faqHeading,
    faqs: [zenactFaq, ...pixelupFaq],
  },
  sections: [],
  moreProjects: [
    { slug: "replay", tags: "Branding, website & product design" },
    { slug: "fuseai", tags: "Branding, website & product design" },
  ],
  // Published 2026-11-05: Arjun cleared the copy audit and the client's OK.
  // The homepage card and the /case-studies row link here.
  publication: {
    status: "published",
    publishedDate: "2026-11-05",
    updatedDate: "2026-11-23",
    blockers: ["No client quote yet."],
  },
};

const valleyFaq: FaqItem = {
  q: "Who designed Valley's website?",
  a: "PIXELUP LABS redesigned Valley's website in 2025 and 2026, built it in Framer and designed Valley's sales deck, inside Valley's existing brand. Valley is an AI outbound platform backed by General Catalyst and Antler. The site went live on 7 January 2026.",
};

// Copy: Growth/SEO-AEO/Article Writing Workspace/pipeline/drafts/valley-case-study.md
// (first draft 2026-11-03, cut about 20% with no stat row, as on CTGT), sources
// and open calls listed there. No client quote yet, so no testimonial block.
// Mockups: Figma gi0G5bUJkrpfJjFybaSFHi (X AI Employee File), node 1:22908,
// the six 1920×1080 frames at 1.5x (its five 1600×1200 frames re-crop five
// of them, so they're out), plus the brand-tile ring from Daksh's post
// 2071536655627067730 (2026-06-29), downscaled from 4K.
const valley: CaseStudy = {
  slug: "valley",
  title: "We made Valley's difference clear before the sales call.",
  metaTitle: "Valley Website, Motion & Sales Deck Design | Case Study",
  metaDescription:
    "PIXELUP LABS redesigned Valley's website inside its existing brand, built it in Framer and designed its sales deck, so buyers see what sets Valley apart.",
  info: {
    client: "Valley",
    year: "2025–2026",
    // No funding row: sources disagree on the round. Not a rebrand: Valley's
    // brand pre-existed (Daksh, 2025-11-12).
    involvement: ["Web Design", "Motion Design", "Framer Development", "Sales Deck"],
    industries: [{ label: "SaaS", slug: "saas" }],
    links: [{ label: "joinvalley.co", href: "https://www.joinvalley.co/" }],
  },
  description: [
    "PIXELUP LABS redesigned Valley's website in 2025 and 2026, built it in Framer and designed its sales deck.",
    "Valley's prospects kept asking how it differed from other LinkedIn tools. The new site answers that before the call.",
    "Valley's team has kept building on the site since it launched on 7 January 2026.",
  ],
  hero: {
    media: { type: "image", src: "/media/valley/monitor.avif" },
    alt: "Valley homepage on a monitor: 'AI-Powered LinkedIn Outreach that Books Sales Calls.', website design by PIXELUP LABS",
    intrinsicSize: { width: 2880, height: 1620 },
  },
  story: {
    company: "Valley",
    statusBadge: "AI outbound",
    headline: "We made Valley's difference clear before the sales call.",
    // joinvalley.co/about (backers, 300+ teams, Zayd's two exits), 2026-11-03.
    summary:
      "Valley is **an AI outbound platform**: it finds the people most likely to buy, researches each one and writes outreach across LinkedIn and email. It's backed by **General Catalyst, Antler and Launch**, and says more than 300 teams use it, including Miro and UiPath. Founder Zayd Ali **built and exited two outbound agencies** first.",
    // No stat row (Arjun, 2026-11-03, on CTGT).
    blocks: [
      {
        kind: "context",
        id: "context",
        heading: "Why did Valley need a new website?",
        items: [
          {
            label: "Where Valley was",
            text: "Valley had a brand it liked. **The homepage didn't explain the engine**, and prospects kept asking how Valley differed from other LinkedIn tools.",
          },
          {
            label: "What Valley asks its buyers to do",
            text: "Let AI run outreach from their own LinkedIn account. **Careless automation gets accounts flagged.**",
          },
          {
            label: "What they asked us for",
            text: "**A new homepage, a product-page template and a sales deck**, inside Valley's existing brand.",
          },
          {
            label: "Why it mattered",
            text: "**Sales leaders have been burned by automation tools.** They buy the one that shows how it works.",
          },
        ],
      },
      {
        kind: "media",
        id: "snapshot-homepage-hero",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/valley/homepage-hero.avif" },
            alt: "Valley homepage hero over an oil-paint landscape, with the signal flow and a Find Leads to Send Messages path",
            intrinsicSize: { width: 2880, height: 1620 },
          },
        },
      },
      {
        kind: "challenge",
        id: "challenge-competitor-question",
        index: "01",
        heading: "Valley's website had to answer the competitor question before the sales call.",
        problem:
          "**HeyReach, Expandi and lemlist all automate LinkedIn.** Prospects finished demos unsure what made Valley different.",
        whyItMattered:
          "If the difference only shows up on the call, **Valley loses everyone who never books one.**",
        whatWeDid:
          "**A landing page has about seven seconds to answer: what is this, why now, why you.** So the page leads with results, names the category, shows the engine, then proves it. The engine is a visible flow: **find, qualify, research, personalise, send.** The comparison is concrete: **a labelled reply-rate chart**, and \"migrated off\" logos styled so they can't pass for customers.",
        outcome:
          "Live on **7 January 2026.** Ten months on, Valley's team has rebuilt parts of it **and kept the migrated-off band and the reply-rate comparison** (checked 3 November 2026).",
      },
      {
        kind: "media",
        id: "snapshot-comparison",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/valley/comparison.avif" },
            alt: "'Powered by the Valley Warm Outbound Engine' section on a dark panel over Valley's oil-paint imagery",
            intrinsicSize: { width: 2880, height: 1620 },
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-engine",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/valley/engine.avif" },
            alt: "Valley's reply-rate comparison against competitors and its 'Who Valley Is Built For' section, beside the Valley mark in a dot grid",
            intrinsicSize: { width: 2880, height: 1620 },
          },
        },
      },
      {
        kind: "challenge",
        id: "challenge-deck",
        index: "02",
        heading: "The sales deck could only show what the product really does.",
        problem:
          "Product decks drift: **callouts start promising features the screenshots can't show.**",
        whyItMattered:
          "**A buyer who sees a feature on a slide and can't find it in the demo stops trusting both.**",
        whatWeDid:
          "We locked the flow in low fidelity first. Then two rules: **cut any callout without a matching screen, and use Valley's own product wording.** The result is 18 slides plus an appendix of annotated screens.",
        outcome: "**Every claim in the deck maps to a screen Valley can show live.**",
      },
      {
        kind: "media",
        id: "snapshot-case-studies",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/valley/case-studies.avif" },
            alt: "Valley's 'How Valley empowers teams to launch and scale' section: customer result cards for Deel, Frang, Kaster and others",
            intrinsicSize: { width: 2880, height: 1620 },
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-workflows",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/valley/workflows.avif" },
            alt: "Valley homepage beside its 'AI-Powered Workflows That Fill Your Calendar' section",
            intrinsicSize: { width: 2880, height: 1620 },
          },
        },
      },
      // Daksh's post 2071536655627067730.
      {
        kind: "media",
        id: "snapshot-brand-ring",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/valley/brand-ring.avif" },
            alt: "Ring of Valley brand tiles, quotes and product screens around 'AI that Finds High-Intent Leads'",
            intrinsicSize: { width: 2880, height: 1620 },
          },
        },
      },
      {
        kind: "afterLaunch",
        id: "after-launch",
        heading: "And this is where Valley ended up.",
        paragraphs: [
          "The site is **a system Valley's team runs without us**: every section a Framer component, testimonials synced across pages, and a product page that copies per feature.",
          "Valley wrote its own copy and kept its brand. We **designed and built the site, made the motion and designed the deck.**",
          "If your brand needs rebuilding from scratch, that's a different project. Valley's didn't, so we didn't touch it.",
          "Web design, motion design, Framer development and sales deck design by PIXELUP LABS, 2025–2026.",
        ],
        cta: {
          text: "If your prospects still ask how you're different after the demo,",
          label: "book a call",
          href: "/call",
        },
      },
    ],
    faqHeading,
    faqs: [valleyFaq, ...pixelupFaq],
  },
  sections: [],
  moreProjects: [
    { slug: "replay", tags: "Branding, website & product design" },
    { slug: "fuseai", tags: "Branding, website & product design" },
  ],
  // Published 2026-11-05: Arjun cleared the copy audit and the client's OK.
  // The homepage card and the /case-studies row link here.
  publication: {
    status: "published",
    publishedDate: "2026-11-05",
    updatedDate: "2026-11-23",
    blockers: ["No client quote yet."],
  },
};

const avantraFaq: FaqItem = {
  q: "Who designed Avantra's brand?",
  a: "PIXELUP LABS is designing Avantra's brand identity in 2026: strategy and moodboards, two visual directions, the logo and wordmark, an illustration and glyph system, deck and memo templates, and website explorations.",
};

// Process-breakdown case study (draft, noindex). The client's name is replaced
// with the stand-in "Avantra". Copy is drawn from the engagement's working notes
// and strategy slides. The engagement is
// still running, so nothing here is a client quote or a result.
const avantra: CaseStudy = {
  slug: "avantra",
  title: "Process breakdown: building Avantra's brand for real-time AI.",
  metaTitle: "Avantra Branding, Illustration & Website Design | Case Study",
  metaDescription:
    "How PIXELUP LABS is building Avantra's brand: moodboards, two directions, an Art Deco × technical system, isometrics, charts, deck and website.",
  info: {
    client: "Avantra",
    year: "2026",
    involvement: [
      "Brand Strategy",
      "Brand Identity",
      "Illustration System",
      "Deck & Memo Design",
      "Website Design",
    ],
    links: [],
  },
  description: [
    "PIXELUP LABS is designing Avantra's brand identity in 2026.",
    "Avantra builds the serving layer for real-time multimodal AI: frontier intelligence at real-time latency.",
    "This is the process so far: the moodboards, the two directions, the system we built from the winner and the turn it took toward technical confidence.",
  ],
  hero: {
    media: { type: "image", src: "/media/avantra/l-night.avif" },
    alt: "Avantra wordmark on a gold billboard above a city street at night",
    intrinsicSize: { width: 2786, height: 2029 },
    hideEdges: 2,
  },
  story: {
    company: "Avantra",
    statusBadge: "Real-time AI inference",
    headline: "Process breakdown: building Avantra's brand for real-time AI.",
    summary:
      "Avantra builds **the serving layer for real-time multimodal AI**, with speech, model and voice co-designed for latency. Its line says it plainly: **frontier intelligence at real-time latency.**",
    blocks: [
      {
        kind: "context",
        id: "context",
        heading: "What was the brief?",
        items: [
          {
            label: "Where Avantra was",
            text: "Avantra had investor materials due, a memo and a deck, and **no identity to put on them**. The brand, the logo and the templates all had to land inside a four-week sprint.",
          },
          {
            label: "What Avantra does",
            text: "Avantra is **the serving layer for real-time multimodal AI**: speech-to-text, the model and text-to-speech co-designed for latency, so a voice agent can answer before the pause feels awkward.",
          },
          {
            label: "What they asked us for",
            text: "A brand identity, a logo and wordmark, deck and memo templates, an illustration system, and a component library with a design.md the team could build from.",
          },
          {
            label: "Why it mattered",
            text: "Avantra did not want to read as **just another AI API** you plug a model into. It wanted to look like the high-performance infrastructure layer powering real-time AI.",
          }
        ],
      },
      {
        kind: "gallery",
        id: "gallery-words",
        heading: "We started with words, not pictures.",
        intro: "Our brand workshop turned into a page of keywords: **frontier intelligence, timeless, engineering-first, latency, gold circuits**. The name means a cycle, a form that builds itself from its own rule, and the founders wanted a hint of Indian lineage. Our first rule: **lineage as character, never as ornament.**",
        media: [],
      },
      {
        kind: "afterLaunch",
        id: "writeup-moodboards",
        heading: "Two moodboards, two bets on the same company.",
        paragraphs: [
          "Before drawing a single logo we wanted to agree on a feeling. The workshop gave us the words; the moodboards turned them into two distinct bets on how Avantra should come across in the room with an investor or an engineering lead.",
          "Both started from the same constraints. **Lineage as character, never as ornament.** Indian, not Greek, structure. Premium without the usual AI gradient. And a brand that could carry the weight of a technical claim like **frontier intelligence at real-time latency**.",
          "Where they differed was in how loud the heritage got and what material carried it: sculpted gold or earthy terracotta. We presented them side by side so the founders could react to a direction, not a detail.",
        ]
      },
      {
        kind: "gallery",
        id: "moodboard-1",
        heading: "Moodboard 1: Art Deco sculpture meets Indic craft.",
        intro: "Expressive type balancing Indic and modern, clean layouts that let the message lead, and art direction drawn from **Art Deco sculpture, bidriware and kolam line drawings**. Repetition carried through colour and gradient, in tones that sit between Art Deco and India.",
        media: [
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/d1-moodboard.avif",
              },
              alt: "Moodboard 1: Art Deco sculpture, bidriware, kolam and gold textures",
              intrinsicSize: {
                width: 1920,
                height: 1080,
              },
              hideEdges: 2,
            },
          }
        ],
      },
      {
        kind: "gallery",
        id: "moodboard-2",
        heading: "Moodboard 2: terracotta, jali and ikat.",
        intro: "An earthier route: the textures of **Indian terracotta and architecture**, maximalist modern Indian typography in editorial layouts, and forms taken from **ikat weaves and architectural jali**. The aim was a specialist inference company with roots, not another Indian startup.",
        media: [
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/d2-moodboard.avif",
              },
              alt: "Moodboard 2: terracotta, jali screens, ikat and Indian architecture",
              intrinsicSize: {
                width: 1920,
                height: 1080,
              },
              hideEdges: 2,
            },
          }
        ],
      },
      {
        kind: "afterLaunch",
        id: "writeup-iteration-1",
        heading: "Iteration 1: two directions, one deck.",
        paragraphs: [
          "A moodboard is easy to like and hard to judge. So for the first review we took both directions onto **the same deck content**: the title slide, the line, the recursion story, a poster and a wordmark lockup. The founders could compare Avantra against Avantra, not mood against mood.",
          "Direction 1 led with gold relief sculpture and an expressive serif and Direction 2 with deep blue, cream and terracotta textures.",
          "The call was quick: **Direction 1 was the clear winner.** The agreed next step was to extend it into two or three logo concepts and test it on the touchpoints that mattered most, the landing page, the deck and posters.",
        ]
      },
      {
        kind: "gallery",
        id: "iteration-1-d1",
        heading: "Direction 1: gold relief and an expressive serif.",
        intro: "Gold relief panels, a sun and a horse in silver, and type that carries the line on its own.",
        media: [
          {
            kind: "pair",
            slots: [
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-wallstone.avif",
                },
                alt: "Direction 1 poster: vertical Avantra wordmark with a gold relief tile, framed on a stone wall",
                intrinsicSize: {
                  width: 1627,
                  height: 2326,
                },
                hideEdges: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-folder.avif",
                },
                alt: "Direction 1 poster: 'Frontier intelligence at real-time time' with a gold relief tile, set in an open presentation folder",
                intrinsicSize: {
                  width: 1530,
                  height: 2186,
                },
                hideEdges: 2,
              },
            ]
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-d1-slide.avif",
              },
              alt: "Direction 1 slide: oversized 'Frontier intelligence at real-time' type beside a silver sun",
              intrinsicSize: {
                width: 2057,
                height: 1308,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-d1-horse.avif",
              },
              alt: "Direction 1 slide: silver horse sculpture on a dark green field",
              intrinsicSize: {
                width: 2880,
                height: 1471,
              },
              hideEdges: 2,
            },
          }
        ],
      },
      {
        kind: "gallery",
        id: "iteration-1-d2",
        heading: "Direction 2: blue, cream and terracotta.",
        intro: "Ikat and jali forms doing the decorating, on a deep blue. The founders later asked to see **key slides in this blue** too, so Direction 2 went onto the same content as Direction 1 for a direct comparison: a title slide over a blue facade, the recursion story beside a terracotta jali pattern and new posters in blue, cream and rust. The blue stayed in the toolkit and comes back as the dark ground of the final direction.",
        media: [
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-d2-blue.avif",
              },
              alt: "Direction 2: Avantra wordmark on deep blue",
              intrinsicSize: {
                width: 2878,
                height: 1620,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "pair",
            slots: [
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-d2-1.avif",
                },
                alt: "Direction 2 poster: 'Frontier intelligence at real-time latency' on navy with line arcs",
                intrinsicSize: {
                  width: 960,
                  height: 1284,
                },
                hideEdges: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-d2-2.avif",
                },
                alt: "Direction 2 poster: sculptural terracotta wave on cream",
                intrinsicSize: {
                  width: 960,
                  height: 1284,
                },
                hideEdges: 2,
              },
            ]
          },
          {
            kind: "pair",
            slots: [
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-d2-3.avif",
                },
                alt: "Direction 2 poster: red ikat bird beside the recursion story",
                intrinsicSize: {
                  width: 1026,
                  height: 1284,
                },
                hideEdges: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-tall.avif",
                },
                alt: "Direction 2 poster: Avantra wordmark over a sculptural wave, in a street lightbox",
                intrinsicSize: {
                  width: 1558,
                  height: 1949,
                },
                hideEdges: 2,
              },
            ]
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-b-tower.avif",
              },
              alt: "Direction 2 title slide: 'Frontier intelligence at real-time latency' over a blue glass facade",
              intrinsicSize: {
                width: 2880,
                height: 1620,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "pair",
            slots: [
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-b-ikat.avif",
                },
                alt: "Direction 2 poster: blue ikat bird beside the recursion story",
                intrinsicSize: {
                  width: 722,
                  height: 962,
                },
                hideEdges: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-b-pattern.avif",
                },
                alt: "Direction 2 poster: 'Frontier intelligence at real-time latency' over a blue arch pattern",
                intrinsicSize: {
                  width: 722,
                  height: 962,
                },
                hideEdges: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-b-arch.avif",
                },
                alt: "Direction 2 poster: Avantra wordmark under a jali star window on rust",
                intrinsicSize: {
                  width: 722,
                  height: 962,
                },
                hideEdges: 2,
              },
            ]
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-b-arch.avif",
              },
              alt: "Direction 2 slide: a jali star window on a rust field",
              intrinsicSize: {
                width: 2880,
                height: 1620,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-b-pattern.avif",
              },
              alt: "Direction 2 slide: 'Frontier intelligence at real-time latency' on cream beside a terracotta pattern",
              intrinsicSize: {
                width: 2880,
                height: 1620,
              },
              hideEdges: 2,
            },
          }
        ],
      },
      {
        kind: "afterLaunch",
        id: "writeup-iteration-2",
        heading: "Iteration 2: Direction 1, pushed further.",
        paragraphs: [
          "Picking a direction is the easy part. **A direction only counts once it works on a real deck, a memo and a poster**, and Avantra's investor materials were already going out on the new brand.",
          "So we took Direction 1 further on the same content. The sun and the horse turned into **posters, cards and lockups**, the recursion story got its own typographic layouts, and we tried the poster system in navy, green, rust and black.",
          "We also tried a character: figures drawn from Indian sculpture and folk tales, led by **a lion, an eagle and the sun** in silver and gold. They looked good in isolation, but each one needed an explanation to connect it to an inference company.",
        ]
      },
      {
        kind: "gallery",
        id: "iteration-2",
        heading: "Sun, horse and the characters.",
        intro: "The lion, the eagle and the sun take turns in the same poster format. Everything else sits on shared content, so each change is easy to compare.",
        media: [
          {
            kind: "pair",
            slots: [
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-fade-1.avif",
                },
                alt: "Character posters crossfading: a silver lion, a silver eagle and a silver sun, each over the recursion story",
                intrinsicSize: {
                  width: 1594,
                  height: 2400,
                },
                crossfade: {
                  srcs: [
                    "/media/avantra/p-fade-2.avif",
                    "/media/avantra/p-fade-3.avif",
                  ],
                  interval: 1500,
                },
                hideRight: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-lion-gold.avif",
                },
                alt: "Character poster: gold lion over 'Frontier intelligence at real-time time'",
                intrinsicSize: {
                  width: 1800,
                  height: 2700,
                },
                hideEdges: 2,
              },
            ]
          },
          {
            kind: "pair",
            slots: [
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-x1-1.avif",
                },
                alt: "Direction 1 extension poster: 'Real-time latency' on black and gold linework",
                intrinsicSize: {
                  width: 1039,
                  height: 1313,
                },
                hideEdges: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-kiosk.avif",
                },
                alt: "Direction 1 extension poster: 'Intelligence per millisecond' with a gold sun figure, in a street kiosk",
                intrinsicSize: {
                  width: 1479,
                  height: 1869,
                },
                hideEdges: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-x4-1.avif",
                },
                alt: "Direction 1 extension poster: sun figure over a wall of credits",
                intrinsicSize: {
                  width: 1039,
                  height: 1313,
                },
                hideEdges: 2,
              },
            ]
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-x3.avif",
              },
              alt: "Direction 1 extension slide: oversized 'Frontier intelligence' type beside a silver sun",
              intrinsicSize: {
                width: 2057,
                height: 1308,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-x4.avif",
              },
              alt: "Direction 1 extension slide: horse and sun mark on a gold field",
              intrinsicSize: {
                width: 2062,
                height: 1314,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "pair",
            slots: [
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-conversation.avif",
                },
                alt: "'The conversation' poster: a silver horse over the recursion story",
                intrinsicSize: {
                  width: 1587,
                  height: 2380,
                },
                hideEdges: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-eagle-gold.avif",
                },
                alt: "Character poster: a gold eagle on cream over the recursion story",
                intrinsicSize: {
                  width: 1598,
                  height: 2397,
                },
                hideEdges: 2,
              },
            ]
          },
        ]
      },
      {
        kind: "afterLaunch",
        id: "writeup-iteration-3",
        heading: "Iteration 3: the heritage at full volume.",
        paragraphs: [
          "Next we explored how far the heritage could go. **Cream and gold leaf, a lotus mark, a peacock and a horse** framed Avantra's claims, like 'intelligence that arrives late is just another pause in the conversation', in an ornate, editorial voice.",
          "Seen across a full set of touchpoints, **the heritage and decoration had started to dominate.** Ornate type, jali patterns and imagery read as historical and elegant, while the technical side had almost nowhere to live.",
          "That was the useful lesson of the round. Avantra sells **latency, throughput and reliability**, and the brand had to look like it could measure them.",
        ]
      },
      {
        kind: "gallery",
        id: "iteration-3",
        heading: "Lotus, peacock and gold leaf.",
        intro: "Slides and posters from the extended explorations, on cream and black.",
        media: [
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-e-lotus.avif",
              },
              alt: "Gold lotus mark on cream with gold leaf edges",
              intrinsicSize: {
                width: 2880,
                height: 1454,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "pair",
            slots: [
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-e-late.avif",
                },
                alt: "Poster: 'Intelligence that arrives late is just another pause in the conversations'",
                intrinsicSize: {
                  width: 1017,
                  height: 1453,
                },
                hideEdges: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-e-frontier.avif",
                },
                alt: "Poster: oversized 'Frontier intelligence at real-time time' type with gold leaf edges",
                intrinsicSize: {
                  width: 919,
                  height: 1310,
                },
                hideEdges: 2,
              },
            ]
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-e-throughput.avif",
              },
              alt: "Slide: 'Throughput, latency, reliability, cost, headcount' beside the lotus mark",
              intrinsicSize: {
                width: 2068,
                height: 1447,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "pair",
            slots: [
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-e-recursion.avif",
                },
                alt: "Poster: a gold eagle over the recursion story on cream",
                intrinsicSize: {
                  width: 1017,
                  height: 1453,
                },
                hideEdges: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-e-structure.avif",
                },
                alt: "Poster: 'Frontier intelligence', structure not ornament, with the lotus mark on navy",
                intrinsicSize: {
                  width: 1017,
                  height: 1453,
                },
                hideEdges: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-e-conversation.avif",
                },
                alt: "Poster: 'The conversation' with a gold horse and sun",
                intrinsicSize: {
                  width: 1017,
                  height: 1453,
                },
                hideEdges: 2,
              },
            ]
          },
          {
            kind: "pair",
            slots: [
              {
                media: {
                  type: "image",
                  src: "/media/avantra/s-e-sun.avif",
                },
                alt: "Square post: a silver sun in a dark medallion on navy",
                intrinsicSize: {
                  width: 1440,
                  height: 1438,
                },
                hideEdges: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/s-e-frontier.avif",
                },
                alt: "Square post: 'Frontier intelligence at real-time latency' on cream with the lotus mark",
                intrinsicSize: {
                  width: 1440,
                  height: 1438,
                },
                hideEdges: 2,
              },
            ]
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-e-peacock.avif",
              },
              alt: "Slide: a white peacock between the words 'picture' and 'ornament' on black",
              intrinsicSize: {
                width: 2753,
                height: 1306,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-e-trident.avif",
              },
              alt: "Slide: Avantra wordmark beside a gold trident on black",
              intrinsicSize: {
                width: 2054,
                height: 1426,
              },
              hideEdges: 2,
            },
          }
        ],
      },
      {
        kind: "afterLaunch",
        id: "writeup-iteration-4",
        heading: "Iteration 4: Art Deco × technical.",
        paragraphs: [
          "Together with the founders we locked the foundation: the coil mark, and a direction we called **Art Deco × technical**. Art Deco, after all, was a celebration of machinery and progress. The brand should feel like that: calm technical confidence, strong typography and precise geometry, in light and dark.",
          "Gold, silver and obsidian became the materials, and every graphic got a job. **A point is compute, a line is a stream, an unbroken line is the serving layer, a loop is a completed turn.** The most important new piece was the isometric illustration: **Avantra's cascaded stack in exploded view**, speech-to-text, model and text-to-speech as layers of one serving system.",
          "The characters survived only as small relief medallions. We pulled back the Indic ornament and brought **voice and real-time interaction** into the visual language through signals, charts and flow. Charts carry Avantra's proof, so they got the same care as the logo.",
          "We also changed how we review. Every round is now judged on the same set of real touchpoints, a website section, a deck slide, social and a blog post, in both modes, shared a day ahead so each call ends with what is settled and what needs another pass.",
        ]
      },
      {
        kind: "gallery",
        id: "iteration-4",
        heading: "Coil, stack and signals.",
        intro: "The coil mark on posters and signage, the exploded stack and the relief medallions, then the deck and website.",
        media: [
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-wallpanel.avif",
              },
              alt: "'Real time' sign with the gold coil mark on a sunlit stucco wall",
              intrinsicSize: {
                width: 2880,
                height: 1891,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "pair",
            slots: [
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-board.avif",
                },
                alt: "'One serving layer for real-time multimodal AI' poster with the gold coil mark, on a street wall",
                intrinsicSize: {
                  width: 1224,
                  height: 1883,
                },
                hideEdges: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-lightbox.avif",
                },
                alt: "'Multimodal capabilities' poster with an isometric stack, in a street lightbox",
                intrinsicSize: {
                  width: 1431,
                  height: 2202,
                },
                hideEdges: 2,
              },
            ]
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-triple.avif",
              },
              alt: "Three lightboxes: 'Production teaches the model', 'Co-designed from the silicon up' and '14x lower first audio latency'",
              intrinsicSize: {
                width: 2168,
                height: 1400,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "strip",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/m-medals.avif",
              },
              alt: "Relief medallions in silver and gold: a peacock, dancers, a horseman, a guardian figure and the sun",
              intrinsicSize: {
                width: 5029,
                height: 720,
              }
            },
            duration: 45,
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-peacock.avif",
              },
              alt: "Gold peacock illustration on a technical grid",
              intrinsicSize: {
                width: 2879,
                height: 1365,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-millisecond.avif",
              },
              alt: "'Every millisecond, accounted for.' time-to-first-token chart slide",
              intrinsicSize: {
                width: 2876,
                height: 1458,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-vajra.avif",
              },
              alt: "'Inside Vajra' radial diagram around the Avantra mark",
              intrinsicSize: {
                width: 2880,
                height: 1620,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-voice.avif",
              },
              alt: "'Winning the voice market' typographic slide with a gold relief tile",
              intrinsicSize: {
                width: 2880,
                height: 1335,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "pair",
            slots: [
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-ft-2.avif",
                },
                alt: "Poster: vertical Avantra wordmark with a silver relief tile",
                intrinsicSize: {
                  width: 789,
                  height: 1158,
                },
                hideEdges: 2,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-window.avif",
                },
                alt: "Poster: 'Frontier intelligence at real-time latency' with a gold relief tile, in a shop window",
                intrinsicSize: {
                  width: 1474,
                  height: 2160,
                },
                hideEdges: 2,
              },
            ]
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-ft-mid.avif",
              },
              alt: "Oversized 'Frontier intelligence at real-time latency' type on dark green",
              intrinsicSize: {
                width: 1820,
                height: 1158,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-frontier-poster.avif",
              },
              alt: "'Frontier intelligence at real-time latency' typographic poster with gold bars",
              intrinsicSize: {
                width: 2876,
                height: 1616,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-quote.avif",
              },
              alt: "Deck quote slide: 'For decades technologists have teased us with the dream'",
              intrinsicSize: {
                width: 2880,
                height: 1620,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-three-ways-deck.avif",
              },
              alt: "Deck slide: 'Three ways to consume Avantra' with three relief medallions on cream",
              intrinsicSize: {
                width: 2880,
                height: 1620,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-web-hero.avif",
              },
              alt: "Website hero: 'Enabling real-time intelligence'",
              intrinsicSize: {
                width: 2879,
                height: 1665,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "video",
                src: "/media/avantra/v-stack-poster.mp4",
                poster: "/media/avantra/v-stack-poster-poster.avif",
              },
              alt: "Website section: the exploded isometric stack assembling under 'Every generated token feeds the next'",
              intrinsicSize: {
                width: 1392,
                height: 1358,
              },
              hideEdges: 2,
              playOnView: true,
            }
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-web-4.avif",
              },
              alt: "Website section: 'Every millisecond, accounted for.' latency chart",
              intrinsicSize: {
                width: 2879,
                height: 1620,
              },
              hideEdges: 2,
            },
          }
        ],
      },
      {
        kind: "afterLaunch",
        id: "writeup-iteration-5",
        heading: "Iteration 5: the final direction.",
        paragraphs: [
          "The latest round is one of the final directions. It takes Art Deco × technical onto **a deep navy ground** and lets the exploded stack lead: every layer carries a number, a label and a measurement.",
          "We animated the stack in Figma for social and the website. **Layers drop into place one at a time, the way a response is assembled token by token**, and the labels arrive last, like readings on a trace.",
          "The same system runs through social, the deck, the latency chart and out-of-home, down to a single line, **'Run it on your workload'**, on a navy door.",
        ]
      },
      {
        kind: "gallery",
        id: "iteration-5",
        heading: "Stack, signals and launch.",
        intro: "The exploded stack in motion, then the launch posts, slides and out-of-home.",
        media: [
          {
            kind: "full",
            slot: {
              media: {
                type: "video",
                src: "/media/avantra/v-stack-token.mp4",
                poster: "/media/avantra/v-stack-token-poster.avif",
              },
              alt: "'Every token feeds the next' slide: the isometric stack assembles layer by layer",
              intrinsicSize: {
                width: 2034,
                height: 1294,
              },
              hideEdges: 2,
              playOnView: true,
            }
          },
          {
            kind: "pair",
            slots: [
              {
                media: {
                  type: "video",
                  src: "/media/avantra/v-stack-frontier.mp4",
                  poster: "/media/avantra/v-stack-frontier-poster.avif",
                },
                alt: "Poster: the exploded stack assembles over oversized 'Frontier intelligence' type",
                intrinsicSize: {
                  width: 1368,
                  height: 1698,
                },
                hideEdges: 2,
                playOnView: true,
              },
              {
                media: {
                  type: "video",
                  src: "/media/avantra/v-stack-multimodal.mp4",
                  poster: "/media/avantra/v-stack-multimodal-poster.avif",
                },
                alt: "'Multimodal capabilities' poster: the stack assembles layer by layer on cream",
                intrinsicSize: {
                  width: 1440,
                  height: 1786,
                },
                hideEdges: 2,
                playOnView: true,
              }
            ],
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-frontier-dark.avif",
              },
              alt: "Slide: oversized 'Frontier intelligence at real-time latency' type on navy",
              intrinsicSize: {
                width: 1943,
                height: 1312,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-millisecond-dark.avif",
              },
              alt: "Slide: 'Every millisecond, accounted for.' latency chart on navy",
              intrinsicSize: {
                width: 2033,
                height: 1308,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-tablet.avif",
              },
              alt: "'Three ways to consume Avantra' on a tablet resting on a linen cushion",
              intrinsicSize: {
                width: 2879,
                height: 1878,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "full",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/l-token-light.avif",
              },
              alt: "Slide: 'Every token feeds the next' with the stack in silver and gold on cream",
              intrinsicSize: {
                width: 2059,
                height: 1310,
              },
              hideEdges: 2,
            },
          },
          {
            kind: "pair",
            slots: [
              {
                media: {
                  type: "video",
                  src: "/media/avantra/v-stack-linkedin.mp4",
                  poster: "/media/avantra/v-stack-linkedin-poster.avif",
                },
                alt: "LinkedIn post: the stack assembles inside the launch carousel",
                intrinsicSize: {
                  width: 1432,
                  height: 1810,
                },
                hideEdges: 2,
                playOnView: true,
              },
              {
                media: {
                  type: "image",
                  src: "/media/avantra/p-doorway.avif",
                },
                alt: "'Run it on your workload' poster on navy, set in a stone doorway",
                intrinsicSize: {
                  width: 2027,
                  height: 2564,
                },
                hideEdges: 2,
              },
            ]
          },
          {
            kind: "strip",
            slot: {
              media: {
                type: "image",
                src: "/media/avantra/m-logos.avif",
              },
              alt: "System lockups: open weights, the Avantra wordmark, the real-time inference badge, the AVC mark and the full lockup",
              intrinsicSize: {
                width: 7457,
                height: 608,
              }
            },
            duration: 35,
          }
        ],
      },
      {
        kind: "afterLaunch",
        id: "after-launch",
        heading: "Where Avantra is now.",
        paragraphs: [
          "This one is still in progress. **The direction is locked as Art Deco × technical**: deep navy, gold and silver, the layered isometric stack, the glyph system and voice-led radial geometry.",
          "Next up is a focused round on the logo and wordmark, an accent palette for charts and actions in light mode, then the component library and design.md the team will build from.",
          "Brand identity, deck, memo and website design by PIXELUP LABS, 2026.",
        ],
        cta: {
          text: "Want to talk about your own brand?",
          label: "Book a call",
          href: "/call",
        },
      },
      {
        kind: "media",
        id: "closing-workload",
        media: {
          kind: "full",
          slot: {
            media: {
              type: "image",
              src: "/media/avantra/l-workload.avif",
            },
            alt: "'Run it on your workload.' slide: the coil mark above a silver ornament with benchmark readings, on navy",
            intrinsicSize: {
              width: 2845,
              height: 1590,
            },
            hideEdges: 2,
          },
        }
      },
    ],
    faqHeading,
    faqs: [avantraFaq, ...pixelupFaq],
  },
  sections: [],
  endCta: {
    label: "Book a call",
    href: links.discoveryCall,
  },
  moreProjects: [
    { slug: "fuseai", tags: "Branding, website & product design" },
    { slug: "henrylabs", tags: "Branding, website & product design" },
  ],
  publication: {
    status: "draft",
    publishedDate: "2026-10-30",
    updatedDate: "2026-11-23",
    blockers: [
      "At publish: set both dates to the publish day.",
      "Engagement still in progress: final logo, wordmark and palette not locked.",
      "Needs Avantra's approval before publishing; no client quotes or results yet.",
    ],
  },
};

// Answers the page's target prompt ("who designed Varick Agents' brand"), so
// it leads the Varick FAQ ahead of the shared questions.
const varickAgentsFaq: FaqItem = {
  q: "Who designed Varick Agents' brand and website?",
  a: "PIXELUP LABS refreshed Varick Agents' brand and designed and built its website in 2026. The work covered a deep navy and serif identity, a custom \"Varick\" wordmark, illustrations of AI agents at work inside SAP and Slack, and a brand book built as a website. The site runs on code and accounts Varick owns, and Varick's own team wrote the copy.",
  href: "/blog/how-to-look-enterprise-ready",
  linkLabel: "How to look credible to enterprise buyers",
};

// Copy: Growth/SEO-AEO/Article Writing Workspace/pipeline/drafts/
// varick-agents-case-study.md (V1, 2026-10-19), sources listed there, QC'd
// 2026-11-13 against varickagents.com: no stat row (no client result yet),
// three challenges to fit the mockup order, and the questionnaire quote
// swapped for its fallback until Vas OKs it. Since handoff Varick removed the
// two homepage illustration scenes, so challenge 02 describes them in the
// past tense. Mockups and the opener film: Krish's hand-off (2026-11-13),
// from Figma "Varick — Case Study Mockups" sets 1 + 2.
const varickAgents: CaseStudy = {
  slug: "varick-agents",
  title: "We rebranded Varick Agents for the billion-dollar companies it sells to.",
  metaTitle: "Varick Agents Branding, Website & Motion Design | Case Study",
  metaDescription:
    "PIXELUP LABS refreshed Varick Agents' brand and built its website in 2026: a deep navy, a custom serif wordmark, and AI agents drawn inside SAP and Slack.",
  info: {
    client: "Varick Agents",
    year: "2026",
    // The brand film went to Varick for its launch, so motion counts.
    involvement: [
      "Brand Identity",
      "Website Design",
      "Website Development",
      "Illustration",
      "Motion Design",
    ],
    // varickagents.com 308s to www.varickagents.com: link the destination.
    links: [
      { label: "varickagents.com", href: "https://www.varickagents.com/" },
      { label: "@varickagents on X", href: "https://x.com/varickagents" },
    ],
  },
  description: [
    "PIXELUP LABS refreshed Varick Agents' brand and designed and built its website in 2026.",
    "Varick sells AI agents to companies doing billions in revenue. It asked for a brand those buyers would trust: calm, serious, and nothing that looks AI-generated.",
    "We deepened Varick's blue to a navy, drew a custom \"Varick\" wordmark, and illustrated AI agents at work inside SAP and Slack.",
    "Varick owns the code, the content system and the lead data behind the site.",
  ],
  hero: {
    media: {
      type: "video",
      src: "/media/varick/opener-loop.mp4",
      poster: "/media/varick/opener-loop-poster.jpg",
    },
    alt: "Varick brand film: close-ups of the letterforms under construction, then the wordmark and V on a blue glow",
    intrinsicSize: { width: 1920, height: 1080 },
  },
  story: {
    company: "Varick Agents",
    statusBadge: "Venture-backed · Enterprise AI",
    headline: "We rebranded Varick Agents for the billion-dollar companies it sells to.",
    // Credibility only. What Varick does and "billions": its careers page and
    // Ashby posts. Fortune 500 clients and 100+ agents in production: its
    // homepage (2026-11-13), Varick's claims, so attributed ("says"). Vas:
    // the 2026-09-28 posts and his X post of 2025-09-03. Citadel Securities:
    // the same posts, Varick's claim.
    summary:
      "Varick Agents builds **AI agents that take over manual work inside large enterprises**, on top of the systems their teams already run. The venture-backed San Francisco company works with companies doing billions in revenue, and **says its clients include Fortune 500 companies**, with more than 100 agents in production. Co-founder and CEO Vas Moza was a software engineer at Meta for three years. Varick's team includes a former COO of Citadel Securities.",
    blocks: [
      {
        kind: "context",
        id: "context",
        heading: "Why did Varick Agents need a brand refresh?",
        items: [
          {
            label: "Where Varick was",
            // Fallback line. With Vas's OK, the questionnaire quote replaces
            // it: "It wanted a brand that reflects, in its own words,
            // **\"the maturity of our work.\"**"
            text: "Varick Agents sells AI agents to companies doing billions in revenue. **It wanted a brand that matched the size of the companies it works with.**",
          },
          {
            label: "What Varick asks its buyers to do",
            text: "Let AI agents work inside the systems their teams use every day, like SAP and Slack. **Big companies don't hand that access to just anyone.**",
          },
          {
            label: "What they asked us for",
            text: "A brand refresh and a new website, built in code Varick could run itself. The brief came down to one job: **look credible to enterprise buyers.** Calm, serious, trustworthy, and nothing that looks AI-generated.",
          },
          {
            label: "Why it mattered",
            text: "The person who signs sits in the C-suite of a company doing billions a year. **They don't pick the cleverest AI vendor. They pick the one that looks safest to sign.**",
          },
        ],
      },
      // Mockups: Figma "Section 3" (node 2770:3812), in its order. Pair
      // partners are cropped to one aspect ratio so their heights match.
      {
        kind: "media",
        id: "snapshot-blade-sign",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/varick/blade-sign.avif" },
            alt: "Varick wordmark on a navy blade sign beside a timber-clad doorway",
            intrinsicSize: { width: 2035, height: 1064 },
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-window-hoodie",
        media: {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/varick/window-v.avif" },
              alt: "Varick V etched on a glass window with a tree behind it",
              intrinsicSize: { width: 998, height: 909 },
            },
            {
              media: { type: "image", src: "/media/varick/hoodie.avif" },
              alt: "Navy Varick hoodie with the wordmark on the chest and the V on the cuff",
              intrinsicSize: { width: 991, height: 903 },
            },
          ],
        },
      },
      {
        kind: "challenge",
        id: "challenge-established",
        index: "01",
        heading: "Varick had to look established without looking like a consulting firm.",
        problem:
          "Varick's buyers already hire consulting firms that look calm and serious. Varick wanted that calm, **without looking like a consulting firm** or like one more AI startup.",
        whyItMattered:
          "Varick asks these buyers to let its agents into their core systems. **Looking new is not the flex there. Looking steady is.**",
        whatWeDid:
          "Varick wanted to keep its blue, so we deepened it to a navy, with Season Mix for headlines and Inter for reading. Firms like McKinsey lead with their names, so **we drew a custom serif \"Varick\" wordmark**, with a small V for browser tabs and avatars.",
        outcome:
          "We carried the same navy, type and wordmark onto the website, LinkedIn banners, a one-pager and Varick's brand book. **Vas Moza previewed the new wordmark on X before the site went live.**",
      },
      {
        kind: "media",
        id: "snapshot-poster-concrete",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/varick/poster-concrete.avif" },
            alt: "Varick 'Make Your Organization AI Native' V poster on a concrete wall",
            intrinsicSize: { width: 1753, height: 1169 },
            // Thomas LJ's 23 Sep 2026 message in #varick-pixelup (10:34 PM
            // IST), verbatim, picked by Arjun 2026-11-13. No avatar (initials
            // show) and no reaction: the original was a custom Slack emoji.
            comment: {
              name: "Thomas LJ",
              org: "Varick Agents",
              time: "Sep 23rd at 10:34 PM",
              quote:
                "hey folks :) thanks for the good work there. love the dark navy and font, reads very pro",
            },
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-laptop-poster",
        media: {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/varick/laptop-lap.avif" },
              alt: "Varick homepage hero, 'Make Your Organization AI Native', on a laptop in someone's lap",
              intrinsicSize: { width: 864, height: 1172 },
            },
            {
              media: { type: "image", src: "/media/varick/poster-brick.avif" },
              alt: "Varick 'deploys AI agent systems inside Fortune 500 organizations' poster on sunlit brick",
              intrinsicSize: { width: 865, height: 1174 },
            },
          ],
        },
      },
      {
        kind: "challenge",
        id: "challenge-agents",
        index: "02",
        heading: "The website had to show what an AI agent actually does.",
        problem:
          "Varick's agents work out of sight. They move records between systems while the team gets on with its day. **Stock photos can't show that, and abstract AI art makes it look like magic.**",
        whyItMattered:
          "Magic is the last thing a CFO wants to buy. **A buyer who can see the agent at work knows what they're signing for.**",
        whatWeDid:
          "We drew the agent at work inside tools the buyer already uses. A pair of homepage scenes showed **how operations run today, then how they run with agents**: an SAP record goes through an agent run and comes out as a Slack approval.",
        outcome:
          "**Two pictures explained the product**, with no robots and no glowing orbs.",
      },
      {
        kind: "media",
        id: "snapshot-billboard-towers",
        media: {
          kind: "full",
          slot: {
            media: { type: "image", src: "/media/varick/billboard-towers.avif" },
            alt: "Varick 'Make Your Organization AI Native' billboard with glass towers",
            intrinsicSize: { width: 1800, height: 1200 },
          },
        },
      },
      {
        kind: "media",
        id: "snapshot-desk-cladding",
        media: {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/varick/laptop-desk.avif" },
              alt: "Varick 'How they run with agents' homepage scene, an agent run between an SAP ledger and a Slack approval, on a laptop on a timber desk",
              intrinsicSize: { width: 901, height: 1222 },
            },
            {
              media: { type: "image", src: "/media/varick/billboard-cladding.avif" },
              alt: "Varick 'AI agent systems inside Fortune 500' sign on a clad building",
              intrinsicSize: { width: 901, height: 1222 },
            },
          ],
        },
      },
      {
        kind: "challenge",
        id: "challenge-ownership",
        index: "03",
        heading: "Varick's team had to own the site and keep building it.",
        problem:
          "Varick sells by industry and by department, and it keeps adding pages. **A site only an agency can change falls behind the sales team.**",
        whyItMattered:
          "Enterprise buyers look for their own industry and their own team before they book a call. **Every lead also had to land in Varick's own systems**, not ours.",
        whatWeDid:
          "We designed and built the main pages around Varick's copy, with shared templates behind the industry and department pages. **The booking form saves every lead to Varick's own database** before a call gets booked.",
        outcome:
          "Varick owns everything the site runs on: **the code, the content system and the lead data.**",
      },
      {
        kind: "media",
        id: "snapshot-lightboxes-arcade",
        media: {
          kind: "pair",
          slots: [
            {
              media: { type: "image", src: "/media/varick/subway-lightboxes.avif" },
              alt: "Varick 'Only AI Native Orgs Will Survive' posters in subway lightboxes",
              intrinsicSize: { width: 1080, height: 1350 },
            },
            {
              media: { type: "image", src: "/media/varick/billboard-arcade.avif" },
              alt: "Varick 'Deploy your first AI Agent' billboard in a brick arcade",
              intrinsicSize: { width: 1014, height: 1268 },
            },
          ],
        },
      },
      {
        kind: "afterLaunch",
        id: "after-launch",
        heading: "And this is where Varick ended up.",
        // Concise, no sales pitch, one book a call at the end (Replay and
        // CTGT pattern, Arjun 2026-10-20). Two decision-makers: the
        // questionnaire's sign-off, Vas and Naomi.
        paragraphs: [
          "Varick's brand rules live on **a website, not a PDF**: logo rules, colours, type, logo downloads and a brief written for AI tools.",
          "Varick came with its positioning settled and **wrote every line on the site**. We refreshed the brand, drew the illustrations, and **designed and built the main pages.**",
          "We worked with two decision-makers at Varick. If your rebrand needs a steering committee, a larger firm fits better.",
          "Brand identity, illustration, website design and development, and motion design by PIXELUP LABS, 2026.",
        ],
        cta: {
          text: "If you sell to the C-suite and your brand doesn't look the part yet,",
          label: "book a call",
          href: "/call",
        },
      },
    ],
    faqHeading,
    // "How long does a typical engagement take?" stays off this page
    // (approved in the brief, 2026-10-16).
    faqs: [
      varickAgentsFaq,
      ...pixelupFaq.filter(
        (item) => item.q !== "How long does a typical engagement take?",
      ),
    ],
  },
  sections: [],
  moreProjects: [
    { slug: "fuseai", tags: "Branding, website & product design" },
    { slug: "streamline", tags: "Branding, positioning & website design" },
  ],
  publication: {
    status: "published",
    publishedDate: "2026-11-23",
    updatedDate: "2026-11-23",
    // Naming Varick, the mockups and the sidebar line cleared by Arjun,
    // 2026-11-13. Shipped 2026-11-23 with laptop-desk.avif as is (Arjun).
    blockers: [
      "laptop-desk.avif shows the SAP mark unblurred, and Varick's live homepage no longer carries that scene: blur it if Varick objects.",
      "No written testimonial yet: Vas offered one once the new site was live (2026-10-22), and it is live as of 2026-11-13.",
    ],
  },
};

export const caseStudies = {
  greptile,
  sainapse,
  sully,
  streamline,
  henryLabs,
  fuseai,
  varickAgents,
  replay,
  ctgt,
  autumn,
  zenact,
  valley,
  avantra,
};
