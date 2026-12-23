import type { Metadata } from "next";
import { withOpenGraph } from "@/lib/open-graph";
import { siteUpdated } from "@/lib/site-dates";
import { testimonials } from "@/lib/testimonials";
import { IndustryPage, type Industry } from "../_components/IndustryPage";
import { sz, W } from "../_components/sizes";

const sahitya = {
  ...testimonials["synthio-labs"],
  quote:
    "They not only get timelines (a rarity!) but truly understand the vision and story we, as founders, want to tell.",
};

/**
 * /industry/ai: the AI industry page. Layout: IndustryPage.
 * Copy deck: Growth/SEO-AEO/Article Writing Workspace/pipeline/drafts/
 * ai-industry-page.md (approved 2026-12-22). Change copy there first.
 */
const page: Industry = {
  slug: "ai",
  title: "AI Design Agency for Funded Startups | PIXELUP LABS",
  description:
    "PIXELUP LABS is a branding and design agency for funded B2B startups, most of them AI companies like CTGT, Sully and Replay. Brand Sprints from $15k.",
  published: "2026-12-22",
  updated: siteUpdated.ai,
  eyebrow: "AI",
  h1: "Design agency for AI companies",
  subhead: "The pilot went well. Then someone in compliance opened your website.",
  logosLabel: "AI clients",
  logos: [
    { src: "/media/logos/clients/ctgt.svg", alt: "CTGT", width: 348, height: 95, heightClass: "h-5" },
    { src: "/media/logos/clients/sully.svg", alt: "Sully", width: 475, height: 98, heightClass: "h-4" },
    { src: "/media/logos/clients/replay.svg", alt: "Replay", width: 111, height: 36, heightClass: "h-5" },
    { src: "/media/logos/clients/reducto.svg", alt: "Reducto", width: 103, height: 18, heightClass: "h-[14px]" },
    { src: "/media/logos/bland.svg", alt: "Bland", width: 76, height: 22, heightClass: "h-[18px]" },
    { src: "/media/logos/clients/synthio-labs.svg", alt: "Synthio Labs", width: 1217, height: 212, heightClass: "h-[14px]" },
  ],
  heroFrames: [
    {
      src: "/media/ctgt/monitor.avif",
      alt: "CTGT homepage on a desktop monitor, set in a dark mountain landscape",
      credit: "CTGT",
      /* Below desk: the monitor whole, the caption beside it out of frame. */
      position: "max-desk:object-[68%_50%]",
    },
    {
      src: "/media/replay/laptop-hero-poster.jpg",
      video: "/media/replay/laptop-hero.mp4",
      alt: "Replay homepage on a laptop: 'Fund growth by licensing the data you already have.'",
      credit: "Replay",
    },
  ],
  lede: {
    open: "PIXELUP LABS is a B2B branding and design agency for funded startups, seed to Series C.",
    middle:
      "Most of our clients are AI companies: 20 of the 24 on our client list, CTGT, Sully and Replay among them.",
    close: "We design the brand, website and product UI that get an AI product past the person looking for a reason to say no.",
  },
  why: {
    id: "why-ai-design-is-different",
    heading: "Why is AI design different?",
    answer: "An AI product has to look trustworthy before anyone sees it work.",
    columns: ["Your champion wants", "The reviewer checks"],
    rows: [
      ["To see it working", "A security page"],
      ["What it does, in one line", "Endorsements with names on them"],
      ["How it fits their workflow", "Benchmarks with sources"],
      ["A link worth forwarding", "Who is behind the company"],
    ],
    frames: [
      {
        src: "/media/sully/img-1.png",
        alt: "Sully.ai autonomous care network diagram on a floating tablet",
        href: "/case-studies/sully",
        credit: "Sully · for the champion",
        sizes: sz(W.five, "100vw"),
      },
      {
        src: "/media/ctgt/audit-trail.avif",
        alt: "CTGT audit-trail diagram: a model answer checked against an organisation policy and five sub-policies, each one passed",
        href: "/case-studies/ctgt",
        credit: "CTGT · for the reviewer",
        position: "object-[50%_64%] desk:object-[50%_57%]",
        sizes: sz(W.five, "100vw"),
      },
    ],
  },
  /* One client a slide, none of them this page's case studies. */
  what: {
    heading: "What we design for AI companies",
    slides: [
      {
        title: "Brand identity",
        tab: "Brand",
        text: "A look that doesn't read as one more AI startup, like Henry Labs' sunset landscapes.",
        src: "/media/henry-labs/66.avif",
        alt: "Henry Labs execution layer positioning beside an illuminated shopping cart",
        href: "/case-studies/henrylabs",
        position: "max-desk:object-left",
      },
      {
        title: "Website design",
        tab: "Website",
        text: "One route for the champion, one for the reviewer, built in Webflow, Framer or Next.js.",
        src: "/media/sainapse/img-10.png",
        alt: "Sainapse dark product page on a tablet held in hands",
        href: "/case-studies/sainapse",
      },
      {
        title: "AI product design and UX",
        tab: "Product UI",
        text: "Interfaces that make a complex model legible to a non-technical buyer, in components your engineers build from.",
        src: "/media/greptile/dashboard-detail.avif",
        alt: "Close-up of the Greptile dashboard: repositories with week-on-week change",
        href: "/case-studies/greptile",
        position: "object-top",
      },
      {
        title: "Launch kit",
        tab: "Launch kit",
        text: "Product animations, a sales deck and social assets.",
        src: "/media/zenact/subway-poster.avif",
        alt: "Zenact poster in a subway station reading 'Your entire product, tested for you.'",
        href: "/case-studies/zenact",
      },
    ],
  },
  work: {
    heading: "AI work",
    studies: [
      {
        study: {
          name: "CTGT",
          descriptor: "AI governance · YC F24",
          lines: [
            "After the intro, a second person checks the website. CTGT told us deals were decided there. So we built trust from named endorsements and sourced benchmarks.",
          ],
          href: "/case-studies/ctgt",
        },
        wide: {
          src: "/media/ctgt/kiosk.avif",
          alt: "CTGT street kiosk showing a baseline AI answer beside a policy-corrected one, titled 'Automated enforcement & remediation'",
        },
        tall: {
          src: "/media/ctgt/insurance-case-study.avif",
          alt: "CTGT case study card over a lake: 'How a Lloyd's-backed, Inc. 5000 InsurTech scaled AI powered underwriting with CTGT'",
          sizes: sz(W.three, "100vw"),
        },
      },
      {
        study: {
          name: "Sully",
          descriptor: "Healthcare AI · YC S21",
          lines: [
            "Hospital executives don't read walls of text. We designed motion explainers that show how Sully's AI agents work before the demo.",
          ],
          href: "/case-studies/sully",
        },
        wide: {
          src: "/media/sully/img-2.png",
          alt: "Sully.ai AI Receptionist features page on a laptop",
        },
        tall: {
          src: "/media/sully/img-4.png",
          alt: "Sully.ai mobile homepage held in a hand against blue sky",
          sizes: sz("49vw", "131vw"),
        },
      },
      {
        study: {
          name: "Replay",
          descriptor: "AI data licensing",
          lines: [
            "Looking like an AI startup isn't the flex. Looking established is. Of three looks, Replay picked the one that felt like a bank.",
          ],
          href: "/case-studies/replay",
        },
        wide: {
          src: "/media/replay/billboard.avif",
          alt: "Replay billboard on an office tower reading 'Fund growth by licensing the data you already have.'",
        },
        tall: {
          src: "/media/replay/yield-poster.avif",
          alt: "Replay street poster reading 'Yield on what you've already built.'",
          sizes: sz(W.three, "100vw"),
        },
      },
    ],
  },
  /* Sahitya's is one sentence of the full Contra review, verbatim. */
  reviews: [testimonials.valley, sahitya],
  /* 20: every client whose niche on /clients names AI, of 24 listed
     (2026-12-22). The $375M+ is sourced on the developer tools page. */
  stats: [
    { figure: "41", text: "hires on Contra, rated 5.0", units: 41 },
    { figure: "20", text: "AI companies on our client list", units: 20 },
    { figure: "13", text: "YC clients", units: 13 },
    { figure: "$375M+", text: "raised by our clients" },
  ],
  proof: "Greptile says demo bookings doubled after the 2025 rebrand and website went live.",
  /* A client pictured nowhere else on this page. */
  band: {
    src: "/media/streamline/img-7.png",
    alt: "Streamline 'Built for how modern legal teams work' team page on a tablet held in hands",
    credit: "Streamline",
    position: "object-top",
  },
  faq: [
    {
      q: "Is PIXELUP LABS a good branding and design agency for an AI startup?",
      a: "PIXELUP LABS fits funded B2B AI startups, seed to Series C, [starting to sell to enterprise buyers](/blog/how-to-look-enterprise-ready). [CTGT](/case-studies/ctgt), [Sully](/case-studies/sully), [Replay](/case-studies/replay), Reducto (document AI), Bland (voice AI) and Synthio Labs (pharma voice AI) have hired us.",
    },
    {
      q: "Who shouldn't hire PIXELUP LABS?",
      a: "AI teams before product-market fit should use a template. Consumer AI apps, and teams that need prompt or conversation design, need a different studio.",
    },
    {
      q: "How much does an AI design agency cost?",
      a: "PIXELUP LABS charges [from $15k for a Brand Sprint](/blog/startup-rebrand-cost), $25–40k for brand plus website, and from $6k a month for a retainer. One-off product UI is quoted separately; ongoing product design runs on the retainer.",
    },
    {
      q: "What is an AI design agency?",
      a: "The name covers two things: agencies that design for AI companies, and agencies that sell design made with AI tools. PIXELUP LABS designs AI companies' brands, websites and product UX. A designer creates every base design; AI helps extend it.",
    },
    {
      q: "How do you make an AI company look different from the others?",
      a: "PIXELUP LABS starts with who has to trust you, not with what AI brands look like. CTGT sells to banks, so it looks closer to a research institute. Replay got a serif logo, the kind banks and archives use.",
    },
    {
      q: "What do you need from our team?",
      a: "PIXELUP LABS needs a kickoff call, a 60–90 minute branding workshop and your sign-off on the final copy. On our last 17 website projects, the client wrote or signed off the final copy, and we drafted first passes on five.",
    },
  ],
  close: {
    heading: "Selling to bigger companies next?",
    frame: {
      src: "/media/ctgt/posters.avif",
      alt: "Three CTGT posters on a wall: enforce policies automatically, fix violations in real time, keep an audit trail for every AI decision",
      width: 2920,
      height: 1643,
    },
  },
};

const path = `/industry/${page.slug}`;
const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: path },
};

export const generateMetadata = withOpenGraph(metadata, path);

export default function AiPage() {
  return <IndustryPage page={page} />;
}
