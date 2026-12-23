import type { Metadata } from "next";
import { withOpenGraph } from "@/lib/open-graph";
import { siteUpdated } from "@/lib/site-dates";
import { testimonials } from "@/lib/testimonials";
import { IndustryPage, type Industry } from "../_components/IndustryPage";
import { sz, W } from "../_components/sizes";

/**
 * /industry/saas: the SaaS industry page. Layout: IndustryPage.
 * Copy deck: Growth/SEO-AEO/Article Writing Workspace/pipeline/drafts/
 * saas-industry-page.md (approved 2026-12-22). Change copy there first.
 */
const page: Industry = {
  slug: "saas",
  title: "SaaS Design Agency: Website, Product, Brand | PIXELUP LABS",
  description:
    "PIXELUP LABS designs the brand, website and product UX of funded B2B startups, SaaS teams like FuseAI among them. Brand Sprints from $15k.",
  published: "2026-12-22",
  updated: siteUpdated.saas,
  eyebrow: "SaaS",
  h1: "Design agency for SaaS companies",
  subhead: "Your buyer compares you with two other tools before the demo. Your site and product have to win that.",
  logosLabel: "SaaS clients",
  logos: [
    { src: "/media/logos/clients/fuseai.png", alt: "FuseAI", width: 378, height: 112, heightClass: "h-5" },
    { src: "/media/logos/clients/valley.svg", alt: "Valley", width: 215, height: 51, heightClass: "h-[18px]" },
    { src: "/media/logos/clients/henrylabs.svg", alt: "Henry Labs", width: 1453, height: 208, heightClass: "h-[13px]" },
    { src: "/media/logos/clients/limelight.svg", alt: "Limelight", width: 600, height: 107, heightClass: "h-4" },
    { src: "/media/logos/sainapse.svg", alt: "Sainapse", width: 155, height: 28, heightClass: "h-4" },
    { src: "/media/logos/streamline.svg", alt: "Streamline", width: 151, height: 31, heightClass: "h-[18px]" },
  ],
  heroFrames: [
    {
      src: "/media/henry-labs/asset-2.avif",
      alt: "Henry Labs website hero 'Own your checkout.' over a glowing mountain landscape",
      credit: "Henry Labs",
    },
    {
      src: "/media/fuseai/subway-billboard-poster.jpg",
      video: "/media/fuseai/subway-billboard.mp4",
      alt: "FuseAI's brand animation playing on a billboard above a subway escalator",
      credit: "FuseAI",
    },
  ],
  lede: {
    open: "PIXELUP LABS is a B2B branding and design agency for funded startups, seed to Series C, SaaS companies among them.",
    middle:
      "We design the brand, website and product UI enterprise buyers trust. FuseAI, Henry Labs and Valley have hired us.",
    close: "FuseAI says free-to-paid trial conversion is 20% higher since we redesigned its brand, website and product.",
  },
  why: {
    id: "why-saas-design-is-different",
    heading: "Why is SaaS design different?",
    answer: "Three things sell a SaaS product: the brand, the site and the app. Stop at the site and the trial opens on your old company.",
    columns: ["The trial user looks for", "The buyer checks"],
    rows: [
      ["A signup with few steps", "Customer logos"],
      ["The product on the homepage", "A security page"],
      ["Pricing", "Integrations with their stack"],
      ["Docs and templates", "How you differ from the other two"],
    ],
    frames: [
      {
        src: "/media/fuseai/laptop-login.avif",
        alt: "FuseAI login screen on a laptop",
        href: "/case-studies/fuseai",
        credit: "FuseAI · for the trial user",
        position: "object-[50%_22%]",
        sizes: sz(W.five, "100vw"),
      },
      {
        src: "/media/valley/comparison.avif",
        alt: "Valley's 'Powered by the Valley Warm Outbound Engine' section on a dark panel over oil-paint imagery",
        href: "/case-studies/valley",
        credit: "Valley · for the buyer",
      },
    ],
  },
  /* One client a slide, none of them this page's case studies. */
  what: {
    heading: "What we design for SaaS companies",
    slides: [
      {
        title: "Brand identity",
        tab: "Brand",
        text: "A mark that holds in a browser tab and on a billboard, like Zenact's.",
        src: "/media/zenact/logo.avif",
        alt: "The Zenact mark: stacked orange bars of different lengths on black",
        href: "/case-studies/zenact",
      },
      {
        title: "SaaS website design",
        tab: "Website",
        text: "Your product, explained in the order a buyer needs it, built in Webflow, Framer or Next.js.",
        src: "/media/streamline/img-9.png",
        alt: "Streamline resources page on a laptop resting on a stone slab",
        href: "/case-studies/streamline",
      },
      {
        title: "SaaS product design and UX",
        tab: "Product UI",
        text: "UX and UI for onboarding, empty states and dashboards, in components your engineers build from.",
        src: "/media/greptile/dashboard-tablet.avif",
        alt: "Greptile dashboard on a tablet held in two hands: highlight of the week, comments per day, credit summary and monthly usage",
        href: "/case-studies/greptile",
        position: "object-[56%_45%]",
      },
      {
        title: "Launch kit",
        tab: "Launch kit",
        text: "Animations, a sales deck and social assets.",
        src: "/media/autumn/leaf-socials.avif",
        alt: "Autumn's leaf mark on a social post, between posts reading 'Webhooks Handled' and 'Credits, limits and usage billing.'",
        href: "/case-studies/autumn",
      },
    ],
  },
  work: {
    heading: "SaaS work",
    studies: [
      {
        study: {
          name: "FuseAI",
          descriptor: "AI sales platform · YC W25",
          lines: [
            "FuseAI wants sales teams to switch tools. We redesigned the brand, website and product so all three look like one company.",
          ],
          href: "/case-studies/fuseai",
        },
        wide: {
          src: "/media/fuseai/billboard.avif",
          alt: "FuseAI 'Unified Revenue Engine' billboard",
        },
        tall: {
          src: "/media/fuseai/phone-homepage.avif",
          alt: "FuseAI website hero on a phone",
          sizes: sz(W.three, "100vw"),
        },
      },
      {
        study: {
          name: "Henry Labs",
          descriptor: "Checkout for AI shopping apps",
          lines: [
            "Shoppers see the button. Platforms sign the contract. We designed for the platform buyer first, then designed the checkout and partner dashboard.",
          ],
          href: "/case-studies/henrylabs",
        },
        wide: {
          src: "/media/henry-labs/frame-2147244047.avif",
          alt: "Henry Labs website use cases displayed on a laptop against an orange landscape",
          /* The source ends in a black strip; the zoom crops it. */
          zoom: "origin-top scale-[1.25]",
        },
        tall: {
          src: "/media/henry-labs/frame-2147244048.avif",
          alt: "Henry Labs mobile features section on a phone framed by a torn chain-link fence",
        },
      },
      {
        study: {
          name: "Valley",
          descriptor: "AI outbound platform",
          lines: [
            "Prospects kept asking how Valley differed from other LinkedIn tools. The new homepage shows the engine, inside the brand Valley already had.",
          ],
          href: "/case-studies/valley",
        },
        wide: {
          src: "/media/valley/monitor.avif",
          alt: "Valley homepage on a monitor: 'AI-Powered LinkedIn Outreach that Books Sales Calls.'",
        },
        tall: {
          src: "/media/valley/brand-ring.avif",
          alt: "Ring of Valley brand tiles, quotes and product screens around 'AI that Finds High-Intent Leads'",
        },
      },
    ],
  },
  reviews: [testimonials.fuseai, testimonials.limelight],
  /* 22: the 24 clients on /clients less Pogo and Jumbo, which make consumer
     apps (2026-12-22). The $375M+ is sourced on the developer tools page. */
  stats: [
    { figure: "41", text: "hires on Contra, rated 5.0", units: 41 },
    { figure: "22", text: "B2B clients", units: 22 },
    { figure: "13", text: "YC clients", units: 13 },
    { figure: "$375M+", text: "raised by our clients" },
  ],
  proof: "PIXELUP LABS is a ten-person studio. We publish our prices.",
  /* A client pictured nowhere else on this page. */
  band: {
    src: "/media/sainapse/img-3.png",
    alt: "Sainapse Rethink Enterprise Intelligence brand film on a cinema screen",
    credit: "Sainapse",
    position: "max-desk:object-[77%_50%]",
  },
  faq: [
    {
      q: "Is PIXELUP LABS a good branding and design agency for a SaaS company?",
      a: "PIXELUP LABS fits funded B2B SaaS companies, seed to Series C, [starting to sell to bigger buyers](/blog/how-to-look-enterprise-ready). [FuseAI](/case-studies/fuseai), [Henry Labs](/case-studies/henrylabs), [Valley](/case-studies/valley), Limelight, Sainapse and Streamline have hired us.",
    },
    {
      q: "Who shouldn't hire PIXELUP LABS?",
      a: "SaaS teams before product-market fit should use a template. Teams that need several full-time product designers, content or paid ads run for them need someone else.",
    },
    {
      q: "How much does a SaaS design agency cost?",
      a: "PIXELUP LABS charges [from $15k for a Brand Sprint](/blog/startup-rebrand-cost), $25–40k for brand plus website, and from $6k a month for a retainer. One-off product UI is quoted separately; ongoing product design runs on the retainer.",
    },
    {
      q: "Can one agency do the brand, website and product UI?",
      a: "Yes: PIXELUP LABS designs all three. FuseAI hired us for all three, with 10+ website pages, an onboarding rework and a dark mode.",
    },
    {
      q: "Do you build the website and the product?",
      a: "PIXELUP LABS builds websites in Webflow, Framer or Next.js. We design product UI and your engineers build it, as Henry Labs' team did with its checkout and dashboard.",
    },
    {
      q: "What do you need from our team?",
      a: "PIXELUP LABS needs a kickoff call, a 60–90 minute branding workshop and your sign-off on the final copy. On our last 17 website projects, the client wrote or signed off the final copy, and we drafted first passes on five.",
    },
  ],
  close: {
    heading: "Selling to bigger buyers next?",
    frame: {
      src: "/media/henry-labs/58.avif",
      alt: "Henry Labs identity and positioning presented on a large conference screen",
      width: 3840,
      height: 2160,
      /* Crops the presentation file's labels off the top corners. */
      zoom: "scale-[1.08]",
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

export default function SaasPage() {
  return <IndustryPage page={page} />;
}
