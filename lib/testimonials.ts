/**
 * Client testimonials. The first six are every written review on the Contra
 * reviews page (https://contra.com/daksh_aswal_dt5tfn27/reviews), pulled on
 * 2026-10-01 and re-checked on 2026-11-27; Contra counts seven because
 * Greptile also left an earlier rating-only review with no text. Replay's is
 * from its Clutch review (https://clutch.co/profile/pixelup-labs), checked on
 * 2026-11-27.
 *
 * Review quotes are verbatim with two exceptions: the two that shorten the
 * brand name are normalized to PIXELUP LABS, per the repo-wide naming rule,
 * and Henry Labs' em dash is split into a second sentence (original kept
 * beside it). Case study quotes note their own edits. Roles
 * are the title on each reviewer's own Contra or Clutch profile. Newest first
 * within each source.
 */

/** The public review pages the quotes come from. Ratings and counts are what
    each page showed on 2026-11-27, except Clutch, re-checked on 2026-12-15
    (4.9 from 4, after a 5.0 review on 2026-12-11): update both when a new
    review lands. */
export const reviewSources = {
  contra: {
    name: "Contra",
    href: "https://contra.com/daksh_aswal_dt5tfn27/reviews",
    rating: "5.0",
    count: 6,
  },
  clutch: {
    name: "Clutch",
    href: "https://clutch.co/profile/pixelup-labs",
    rating: "4.9",
    count: 4,
  },
} as const;

export type ReviewSource = keyof typeof reviewSources;

export interface Testimonial {
  slug: string;
  quote: string;
  name: string;
  role?: string;
  company?: string;
  /** Approved client wordmark from public/media/logos/clients. Width and
      height are the SVG's viewBox, so next/image keeps its aspect ratio. */
  logo?: { src: string; width: number; height: number };
  /** A real photo of the reviewer: a square local file under public/media,
      never a hotlink. ClientReviews only lists reviews that have one. */
  photo?: string;
  /** The public page the review is published on. */
  source?: ReviewSource;
  /** A one-off public source that is not a review site, such as an X post.
      Quotes from private channels (Slack) have neither and show no link. */
  sourceLink?: { name: string; href: string };
  /** Date the review was posted. */
  date: string;
}

export const testimonials = {
  henrylabs: {
    slug: "henrylabs",
    // Em dash split into a second sentence. Contra original ends: "Fast,
    // thoughtful, and easy to work with — highly recommend!"
    quote:
      "PIXELUP LABS has been a great partner for us at Henry Labs. They handled our landing page redesign and core product design, and the output speaks for itself. Fast, thoughtful, and easy to work with. Highly recommend!",
    name: "Faaris Hussain",
    role: "COO",
    company: "Henry Labs",
    logo: { src: "/media/logos/clients/henrylabs.svg", width: 1453, height: 208 },
    photo: "/media/henry-labs/faaris-hussain.jpg",
    source: "contra",
    date: "2026-04-28",
  },
  "contra-labs": {
    slug: "contra-labs",
    quote:
      "Great collaboration with Daksh! Great experience with reliable communication, fast iteration, and implementing feedback quickly. Thank you for the hard work dedicated to our project!",
    name: "Alli Minetti",
    role: "Human Data Research",
    company: "Contra Labs",
    source: "contra",
    date: "2026-02-09",
  },
  "jerry-liu": {
    slug: "jerry-liu",
    quote:
      "Daksh has top tier design sense. Would recommend working with him on branding.",
    name: "Jerry Liu",
    company: "Dayflow",
    source: "contra",
    date: "2025-08-26",
  },
  "synthio-labs": {
    slug: "synthio-labs",
    quote:
      "We've had a great experience working with Daksh and team. They not only get timelines (a rarity!) but truly understand the vision and story we, as founders, want to tell. Their brand and design aesthetic is modern, and deeply aligned with product thinking it never feels like design for design’s sake. Looking forward to continuing the collaboration as we build out our product further.",
    name: "Sahitya S",
    role: "Co-founder",
    company: "Synthio Labs",
    logo: { src: "/media/logos/clients/synthio-labs.svg", width: 1217, height: 212 },
    photo: "/media/reviews/sahitya-s.avif",
    source: "contra",
    date: "2025-07-25",
  },
  jumbo: {
    slug: "jumbo",
    quote:
      "Daksh (w/ PIXELUP LABS) has been a key design partner in our journey at Jumbo. They've helped us rethink core product flows and craft new game experiences with clarity and speed. The team brings sharp thinking, great taste, and a bias for execution, highly recommended for fast-moving product teams.",
    name: "Devansh Agarwal",
    role: "Co-founder",
    company: "Jumbo",
    logo: { src: "/media/logos/clients/jumbo.svg", width: 870, height: 180 },
    photo: "/media/reviews/devansh-agarwal.avif",
    source: "contra",
    date: "2025-06-03",
  },
  greptile: {
    slug: "greptile",
    // Verbatim from Daksh Gupta's Contra review (2025-05-26). Quote it as
    // written: the earlier version swapped in "PIXELUP LABS" and "them".
    quote:
      "Daksh is a tier-1 designer, with great taste, attention-to-detail, and strong product intuition. I highly recommend working with him.",
    name: "Daksh Gupta",
    role: "CEO",
    company: "Greptile",
    logo: { src: "/media/logos/clients/greptile.svg", width: 256, height: 62 },
    photo: "/media/greptile/daksh-gupta.png",
    source: "contra",
    date: "2025-05-26",
  },
  replay: {
    slug: "replay",
    // Verbatim from the Clutch review, the answer to "What did you find most
    // impressive about them?". Clutch's own pull quote is its first half.
    quote:
      "They're super easy to work with and deliver a really amazing work product that feels differentiated, new, and high-quality at a great price and at great speed.",
    name: "Brendan Mahony",
    role: "CEO",
    company: "Replay",
    logo: { src: "/media/logos/clients/replay.svg", width: 111, height: 36 },
    photo: "/media/replay/brendan-mahony-x.jpg",
    source: "clutch",
    date: "2026-09-28",
  },
  // The quotes below are the ones the case studies carry, with the same
  // wording, names and titles as the case study pages.
  //
  // Brendan's X post, pinned on the Replay case study. "PIXELUP LABS"
  // replaces his "Pixel", as on that page (Arjun, 2026-10-20). Same slug as
  // the Clutch review, so the Replay case study leaves either out.
  "replay-x": {
    slug: "replay",
    quote:
      "PIXELUP LABS nailed our brand + website + component library. Best agency I've ever worked with.",
    name: "Brendan Mahony",
    role: "Founder & CEO",
    company: "Replay",
    logo: { src: "/media/logos/clients/replay.svg", width: 111, height: 36 },
    photo: "/media/replay/brendan-mahony-x.jpg",
    sourceLink: {
      name: "X",
      href: "https://x.com/bmaho2211/status/2110720543313768555",
    },
    date: "2026-10-15",
  },
  // Saurav's answers to our case-study questions (#fuseai-pixelup Slack,
  // 10 Oct 2026), as on the FuseAI case study. OK'd for use with his name on
  // 12 Oct. "[PIXELUP LABS]" replaces his "pixel labs", "[higher]" his "hire".
  // The photo is from his Slack profile and only 40px.
  fuseai: {
    slug: "fuseai",
    quote:
      "[PIXELUP LABS] came and supported us building a high quality logo + brand + giving character to our website. Improved customer feedback and [higher] free to paid trial conversions on the product. Good creative judgement as a team with strong branding expertise.",
    name: "Saurav Bubber",
    role: "Co-founder & CEO",
    company: "FuseAI",
    logo: { src: "/media/logos/clients/fuseai.png", width: 378, height: 112 },
    photo: "/media/fuseai/saurav-bubber.png",
    date: "2026-10-10",
  },
  // Ayush's X post (14 Oct 2026), quoting Daksh's "companies we want to work
  // with" post. Paraphrased at Arjun's request (2026-12-02): original "Highly
  // recommend working with these guys! They did our landing page", plus a
  // line about Autumn customers on that list, left out. Title per the Autumn
  // case study; photo is his X avatar (400px), saved with Arjun's OK.
  autumn: {
    slug: "autumn",
    quote: "Highly recommend working with PIXELUP LABS! They designed our landing page.",
    name: "Ayush Rodrigues",
    role: "CEO",
    company: "Autumn",
    logo: { src: "/media/logos/clients/autumn-pricing.svg", width: 894, height: 220 },
    photo: "/media/autumn/ayush-rodrigues.jpg",
    sourceLink: {
      name: "X",
      href: "https://x.com/ay_ushr/status/2110402302230061554",
    },
    date: "2026-10-14",
  },
  // Anna's public comment on our LinkedIn post about Monumint's brand (29 Sep
  // 2026), added at Arjun's request (2026-12-29). Verbatim, except that a
  // closing blue heart is left out and a full stop added. Title from
  // Anna's LinkedIn headline. The photo is from Arjun (2026-12-29), cropped to
  // the face, which also drops a white heart in its corner.
  monumint: {
    slug: "monumint",
    quote: "Loved working with you guys + love the new brand! Definitely monumental.",
    name: "Anna Pojawis",
    role: "CTO & Co-founder",
    company: "Monumint",
    logo: { src: "/media/logos/clients/monumint.svg", width: 817, height: 109 },
    photo: "/media/monumint/anna-pojawis.jpg",
    sourceLink: {
      name: "LinkedIn",
      href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7510707850734727168?commentUrn=urn%3Ali%3Acomment%3A%28ugcPost%3A7510707850734727168%2C7510753349357649921%29&dashCommentUrn=urn%3Ali%3Afsd_comment%3A%287510753349357649921%2Curn%3Ali%3AugcPost%3A7510707850734727168%29",
    },
    date: "2026-09-29",
  },
  // Shubh's X post (12 Jun 2026), quoting Daksh's post of the Valley site.
  // Verbatim except "[PIXELUP LABS]" for "@dakshpixelup and his team" and a
  // trailing "btw" dropped. Title from his X profile ("Head of Growth at
  // valley"); photo is his X avatar (400px), saved with Arjun's OK.
  valley: {
    slug: "valley",
    quote:
      'If you\'re an AI company, we had an incredible time getting our website re-done by [PIXELUP LABS]. Extremely professional and an incredible eye for detail. These guys have "taste". Highly recommend them for all sorts of design work.',
    name: "Shubh Agrawal",
    role: "Head of Growth",
    company: "Valley",
    logo: { src: "/media/logos/clients/valley.svg", width: 215, height: 51 },
    photo: "/media/valley/shubh-agrawal.jpg",
    sourceLink: {
      name: "X",
      href: "https://x.com/ShubhAgrawal26/status/2065424526817780063",
    },
    date: "2026-06-12",
  },
  // From David's LinkedIn post (July 2026), a verbatim excerpt. No photo yet:
  // his initials show until he sends one.
  limelight: {
    slug: "limelight",
    quote:
      "over the last 12 years, I've worked with: Big-name website agencies. 'Top-rated' Upwork freelancers. Designers with huge followings. And none came close.",
    name: "David Walsh",
    role: "CEO",
    company: "Limelight",
    logo: { src: "/media/logos/clients/limelight.svg", width: 600, height: 107 },
    sourceLink: {
      name: "LinkedIn",
      href: "https://www.linkedin.com/posts/david-walsh-limelight_12-weeks-ago-i-hired-these-four-lads-from-activity-7479919098047389696-UaPB",
    },
    date: "2026-07-06",
  },
  // Thomas LJ's message in #varick-pixelup (23 Sep 2026), quoted on the
  // Varick Agents case study. Original: "hey folks :) thanks for the good
  // work there. love the dark navy and font, reads very pro". The opener is
  // dropped and the sentences capitalized and closed. No
  // photo: initials show, as on that page.
  "varick-agents": {
    slug: "varick-agents",
    quote: "Thanks for the good work there. Love the dark navy and font, reads very pro.",
    name: "Thomas LJ",
    company: "Varick Agents",
    logo: { src: "/media/logos/clients/varick-agents.svg", width: 320, height: 90 },
    date: "2026-09-23",
  },
} satisfies Record<string, Testimonial>;

/** The /call sidebar slider, in display order. Greptile leads; Henry Labs and
    Jumbo follow because both quotes speak to the team, not just one designer. */
export const callPageTestimonials: Testimonial[] = [
  testimonials.greptile,
  testimonials.henrylabs,
  testimonials.jumbo,
];

/** The site-wide reviews section (components/ClientReviews.tsx), in display
    order: public reviews and the quotes our case studies carry, from clients
    on the roster. Photos are real and local (no photo shows initials).
    Greptile leads, as on /call. Jumbo's and Synthio Labs' photos are the
    reviewers' own Contra avatars, saved to public/media/reviews on
    2026-11-27. Replay appears once, with the X quote its case study uses.
    Autumn's is Ayush's X post, paraphrased. */
export const clientReviews: Testimonial[] = [
  testimonials.greptile,
  testimonials["replay-x"],
  testimonials.autumn,
  testimonials.fuseai,
  testimonials.valley,
  testimonials.henrylabs,
  testimonials.jumbo,
  testimonials["synthio-labs"],
  // Varick Agents is held back until Vas sends the written testimonial he
  // offered (Arjun, 2026-12-02); its entry above stays for when it lands.
];
