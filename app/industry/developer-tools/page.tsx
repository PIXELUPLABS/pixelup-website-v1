import type { Metadata } from "next";
import { withOpenGraph } from "@/lib/open-graph";
import { siteUpdated } from "@/lib/site-dates";
import { testimonials } from "@/lib/testimonials";
import { IndustryPage, type Industry } from "../_components/IndustryPage";
import { sz, W } from "../_components/sizes";

/**
 * /industry/developer-tools: the developer tools industry page (moved from
 * /for-devtools before it went live, 2026-12-18). Layout: IndustryPage.
 * Copy deck: Growth/SEO-AEO/Article Writing Workspace/pipeline/drafts/
 * developer-tools-industry-page.md. Every line of copy, price and claim
 * comes from that deck; change it there first.
 */
const page: Industry = {
  slug: "developer-tools",
  title: "Devtools Design Agency: Brand, Site, Product | PIXELUP LABS",
  description:
    "PIXELUP LABS designs brand, site and product UI for funded B2B startups, seed to Series C, devtools teams like Greptile included. Brand Sprints from $15k.",
  published: "2026-12-15",
  updated: siteUpdated.developerTools,
  eyebrow: "Developer tools",
  h1: "Design agency for developer tools companies",
  subhead: "Developers already use your tool. We make the brand the buyer who signs can trust too.",
  logosLabel: "Developer tools clients",
  /* The six developer tools clients, as on /clients. Heights from ClientRow's
     28px frames scaled to the logo strip's 18px, so the marks sit level. */
  logos: [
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
  ],
  /* Zenact's site on a tablet comes first, so the first thing on the page is
     a developer tools website; below desk it sits at 35% so the 576/548 crop
     keeps the whole tablet. Neither frame is used again on the page. */
  heroFrames: [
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
  ],
  lede: {
    open: "PIXELUP LABS is a B2B branding and design agency for funded startups, seed to Series C, developer tools companies among them.",
    middle:
      "We design the brand, website and product UI enterprise buyers trust. Six developer tools teams have hired us, including Greptile, Autumn and Zenact.",
    close: "Greptile says demo bookings doubled after the 2025 rebrand and website went live.",
  },
  why: {
    id: "why-devtools-design-is-different",
    heading: "Why is devtools design different?",
    answer: "Developers adopt your tool. Someone else signs for it.",
    columns: ["The developer looks for", "The buyer checks"],
    rows: [
      ["An install command to copy", "A security or trust page"],
      ["Docs", "SOC 2 status, stated plainly"],
      ["An API reference and SDKs", "Customer logos"],
      ["The GitHub repository", "Proof it runs at scale"],
    ],
    frames: [
      {
        src: "/media/greptile/dashboard-tablet.avif",
        alt: "Greptile dashboard on a tablet held in two hands: highlight of the week, comments per day, credit summary and monthly usage",
        href: "/case-studies/greptile",
        credit: "Greptile · for the developer",
        position: "object-[56%_45%]",
      },
      {
        src: "/media/zenact/phone-built-for-scale.avif",
        alt: "Hand holding a phone showing Zenact's 'Built for Scale, Security, and Speed' section",
        href: "/case-studies/zenact",
        credit: "Zenact · for the buyer",
        ratio: "aspect-[4/5] desk:aspect-video",
        position: "object-[49%_48%]",
        sizes: sz(W.five, "210vw"),
      },
    ],
  },
  /* One client a slide, none of them the page's case studies (Arjun,
     2026-12-17: "use different clients' showcase for the services visuals"). */
  what: {
    heading: "What we design for developer tools companies",
    slides: [
      {
        title: "Brand identity",
        tab: "Brand",
        text: "A mark that reads at favicon size, like Replay's.",
        src: "/media/replay/logo-loop-poster.jpg",
        video: "/media/replay/logo-loop.mp4",
        alt: "Replay's arch mark and serif wordmark drawn as vector outlines",
        href: "/case-studies/replay",
      },
      {
        title: "Website design",
        tab: "Website",
        text: "One route for developers, one for buyers, built in Webflow, Framer or Next.js.",
        src: "/media/sainapse/img-6.png",
        alt: "Sainapse website homepage on a laptop in tall grass",
        href: "/case-studies/sainapse",
      },
      {
        title: "Product design and UX",
        tab: "Product UI",
        text: "Dashboards and product screens, in components your engineers build from.",
        src: "/media/fuseai/laptop-login.avif",
        alt: "FuseAI login screen on a laptop",
        href: "/case-studies/fuseai",
        /* A portrait source: the band holding the screen, not the hands. */
        position: "object-[50%_22%]",
      },
      {
        title: "Launch kit",
        tab: "Launch kit",
        text: "Animations, a demo video and social assets.",
        src: "/media/ctgt/billboard.avif",
        alt: "CTGT street billboard reading 'Experience the next evolution of AI governance' over a misty mountain range",
        href: "/case-studies/ctgt",
      },
    ],
  },
  work: {
    heading: "Developer tools work",
    studies: [
      {
        study: {
          name: "Greptile",
          descriptor: "AI code review · YC W24",
          lines: ["Our 2025 rebrand and design system gave Greptile 200+ components, with developer-first docs."],
          href: "/case-studies/greptile",
        },
        /* Its logo construction animation over its still. */
        wide: {
          src: "/media/greptile/logo-construction-poster.jpg",
          alt: "Greptile's mark and wordmark drawn as vector outlines, each detail cut into its final shape",
          embed: "/media/greptile/logo-construction.html?fit=cover",
        },
        tall: {
          src: "/media/greptile/grep-trust.avif",
          alt: "Greptile terminal poster: '$ grep -r trust .' over a file list with a race condition flagged",
          position: "object-top",
          sizes: sz(W.three, "100vw"),
        },
      },
      {
        study: {
          name: "Autumn",
          descriptor: "Billing infrastructure · YC S25",
          lines: [
            "Our 2026 site gave developers an install command, and buyers logos, SOC 2 Type 2 status and proof of scale.",
          ],
          href: "/case-studies/autumn",
        },
        wide: {
          src: "/media/autumn/laptop.avif",
          alt: "Autumn homepage on a laptop against a dark pegboard wall",
          position: "max-desk:object-[65%_45%]",
        },
        tall: {
          src: "/media/autumn/stop-rebuilding-billing.avif",
          alt: "Autumn poster reading 'Stop rebuilding billing' beside a stack of autumn.ts code windows",
          position: "object-left",
        },
      },
      {
        study: {
          name: "Zenact",
          descriptor: "AI QA engineer",
          lines: [
            "Zenact couldn't name its pilot customers yet, so we built trust in words: enterprise capabilities and a security section.",
          ],
          href: "/case-studies/zenact",
        },
        wide: {
          src: "/media/zenact/laptop-wordmark.avif",
          alt: "Laptop showing the orange zenact wordmark across the footer of Zenact's website",
        },
        tall: {
          src: "/media/zenact/hoodie.avif",
          alt: "Black hoodie with the orange zenact wordmark and stacked orange bars on the sleeves",
        },
      },
    ],
  },
  reviews: [testimonials.greptile, testimonials.autumn],
  /* The $375M+ is every round our clients announced themselves or that the
     press reported, summed per client (about $380M, checked 2026-12-17; the
     proof-bank patch of that date lists each round). */
  stats: [
    { figure: "41", text: "hires on Contra, rated 5.0", units: 41 },
    { figure: "6", text: "clients that build developer tools", units: 6 },
    { figure: "13", text: "YC clients", units: 13 },
    { figure: "$375M+", text: "raised by our clients" },
  ],
  proof: "PIXELUP LABS is a ten-person studio. We publish our prices.",
  /* A client pictured nowhere else on this page. */
  band: {
    src: "/media/streamline/img-1.png",
    alt: "Streamline homepage hero 'In-house legal runs on Streamline' on a tablet held in hands",
    credit: "Streamline",
    position: "max-desk:object-[25%_50%]",
  },
  faq: [
    {
      q: "Is PIXELUP LABS a good branding and design agency for a developer tools company?",
      a: "PIXELUP LABS fits funded developer tools companies, seed to Series C, [starting to sell to enterprise buyers](/blog/how-to-look-enterprise-ready). Six have hired us: [Greptile](/case-studies/greptile), [Autumn](/case-studies/autumn), [Zenact](/case-studies/zenact), Revyl (AI testing), Dayflow (developer productivity) and Workers.io (AI coding agents).",
    },
    {
      q: "Who shouldn't hire PIXELUP LABS?",
      a: "Teams before product-market fit should use a template. None of our six developer tools clients was a multi-product platform or an open-source foundation.",
    },
    {
      q: "How much does a devtools design agency cost?",
      a: "PIXELUP LABS charges [from $15k for a Brand Sprint](/blog/startup-rebrand-cost), $25–40k for brand plus website, and from $6k a month for a retainer. One-off product UI is quoted separately; ongoing product design runs on the retainer.",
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
      q: "What do you need from our team?",
      a: "PIXELUP LABS needs a kickoff call, a 60–90 minute branding workshop and your sign-off on the final copy. On our last 17 website projects, the client wrote or signed off the final copy, and we drafted first passes on five.",
    },
  ],
  close: {
    heading: "Selling to bigger companies next?",
    frame: {
      src: "/media/greptile/vibe-check.avif",
      alt: "Greptile banner answering 'vibe coding?' with 'vibe check greptile.' over a dot-matrix lizard",
      embed: "/media/greptile/vibe-check.html",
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

export default function DeveloperToolsPage() {
  return <IndustryPage page={page} />;
}
