import type { Metadata } from "next";
import { withOpenGraph } from "@/lib/open-graph";
import { siteUpdated } from "@/lib/site-dates";
import { testimonials } from "@/lib/testimonials";
import { IndustryPage, type Industry } from "../_components/IndustryPage";
import { sz, W } from "../_components/sizes";

/**
 * /industry/fintech: the fintech industry page. Layout: IndustryPage.
 * Copy deck: Growth/SEO-AEO/Article Writing Workspace/pipeline/drafts/
 * fintech-industry-page.md. Change copy there first.
 */
const page: Industry = {
  slug: "fintech",
  title: "Fintech Design Agency for B2B Startups | PIXELUP LABS",
  description:
    "PIXELUP LABS is a branding and design agency for funded B2B startups, fintechs like Monumint, Autumn and Henry Labs among them. Brand + website from $40k.",
  published: "2026-12-29",
  updated: siteUpdated.fintech,
  eyebrow: "Fintech",
  h1: "Design agency for fintech companies",
  subhead: "Before anyone moves money through you, someone checks your website.",
  logosLabel: "Billing, checkout and bank software",
  logos: [
    { src: "/media/logos/clients/monumint.svg", alt: "Monumint", width: 817, height: 109, heightClass: "h-[14px]" },
    { src: "/media/logos/clients/autumn-pricing.svg", alt: "Autumn", width: 894, height: 220, heightClass: "h-5" },
    { src: "/media/logos/clients/henrylabs.svg", alt: "Henry Labs", width: 1453, height: 208, heightClass: "h-[13px]" },
    { src: "/media/logos/clients/ctgt.svg", alt: "CTGT", width: 348, height: 95, heightClass: "h-5" },
  ],
  heroFrames: [
    {
      src: "/media/monumint.jpg",
      alt: "Monumint's website on a laptop: 'Conversational AI for finance institutions' over an engraving of a columned building",
      credit: "Monumint",
      /* Below desk: the laptop whole. */
      position: "max-desk:object-[49%_50%]",
    },
    {
      /* Its own still: the case study's poster is the film's first, almost
         black frame. */
      src: "/media/henry-labs/hero-poster-lit.jpg",
      video: "/media/henry-labs/hero.mp4",
      alt: "Henry Labs' angular mark glowing in sunset colors on black",
      credit: "Henry Labs",
    },
  ],
  lede: {
    open: "PIXELUP LABS is a B2B branding and design agency for funded startups, seed to Series C, fintech companies among them.",
    middle:
      "We design the brand, website and product UI that hold up when a bank, platform or finance team checks. Monumint sells conversational AI to banks, credit unions and lenders.",
    close: "We took its rebrand and website from kickoff to public launch in seven weeks.",
  },
  why: {
    id: "why-fintech-design-is-different",
    heading: "Why is fintech design different?",
    answer: "A fintech gets judged twice: by the person who wants it, and by the person who answers for the risk.",
    columns: ["Your buyer wants", "The risk reviewer checks"],
    rows: [
      ["What it does, in plain words", "SOC 2 status and how to get the report"],
      ["Which tools it plugs into", "An audit trail"],
      ["Pricing they can forecast", "Encryption and uptime"],
      ["A quick way to try it", "The people behind the company"],
    ],
    /* The 2023 text, under "Business Experience" (read 2026-12-23). A
       replacement proposed 2026-09-15 drops this point: re-check on ship day. */
    note: {
      link: "Federal guidance from 2023",
      href: "https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management",
      text: "says reviewing a vendor's website and marketing materials can help a bank check the vendor's claims.",
    },
    frames: [
      {
        src: "/media/autumn/api-tabs-poster.avif",
        alt: "Autumn's attach, check and track API tabs under a 'Stop rebuilding billing' headline",
        href: "/case-studies/autumn",
        credit: "Autumn · for the buyer",
        sizes: sz(W.five, "100vw"),
      },
      {
        src: "/media/ctgt/billboards.avif",
        alt: "Two CTGT billboards on a green wall: 'CTGT is real time infrastructure for controllable AI' and 'Frontier level accuracy and reliability'",
        href: "/case-studies/ctgt",
        credit: "CTGT · for the reviewer",
        sizes: sz(W.five, "100vw"),
      },
    ],
  },
  /* One client a slide, none of them this page's case studies. */
  what: {
    heading: "What we design for fintech companies",
    slides: [
      {
        title: "Brand identity",
        tab: "Brand",
        text: "A brand that can be trusted at first glance, like Replay's.",
        src: "/media/replay/engraving.avif",
        alt: "Replay poster pairing a Pegasus engraving with spreadsheet records, framed on a stone wall",
        href: "/case-studies/replay",
        position: "object-[50%_12%]",
      },
      {
        title: "Website design",
        tab: "Website",
        text: "The pitch for your buyer and the proof for the reviewer, built in Webflow, Framer or Next.js.",
        src: "/media/streamline/img-5.png",
        alt: "Streamline website collage with desktop homepage, mobile mockup, and integration tiles",
        href: "/case-studies/streamline",
      },
      {
        title: "Fintech product design and UX",
        tab: "Product UI",
        text: "Checkout, onboarding and dashboards, in components your engineers build from.",
        src: "/media/greptile/dashboard-tablet.avif",
        alt: "Greptile dashboard on a tablet held in two hands: highlight of the week, addressed comments per PR, credit summary and monthly usage",
        href: "/case-studies/greptile",
        position: "object-[56%_45%]",
      },
      {
        title: "Launch kit",
        tab: "Launch kit",
        text: "Animations, social assets and a sales deck for the bank meeting.",
        src: "/media/sainapse/img-9.png",
        alt: "Sainapse Rethink Enterprise Intelligence framed billboard poster mockup",
        href: "/case-studies/sainapse",
      },
    ],
  },
  work: {
    heading: "Fintech work",
    studies: [
      {
        /* No case study yet, so no link. Add `href` when it's live. */
        study: {
          name: "Monumint",
          descriptor: "AI agents for banks and lenders · YC W24",
          lines: [
            "Banks and lenders answer to regulators, so compliance gets its own section on Monumint's site, set against engraved columns. Monumint had already picked its name, and we built the brand around it.",
          ],
        },
        /* Both captured from monumint.com, 2026-12-29. */
        wide: {
          src: "/media/monumint/compliance-section.avif",
          alt: "Monumint website section 'Auditable & Compliant by default' over an engraving of classical columns",
          position: "object-left",
        },
        tall: {
          src: "/media/monumint/loan-options-phone.avif",
          alt: "Monumint website on a phone: an AI agent comparing loan options for a borrower, above 'Meet customers where they are'",
          sizes: sz(W.three, "100vw"),
        },
      },
      {
        study: {
          name: "Autumn",
          descriptor: "Billing infrastructure on Stripe · YC S25",
          lines: [
            "Engineers don't run revenue through a tool that looks like a side project. We kept the neon Autumn wanted and showed buyers its SOC 2 Type 2 status.",
          ],
          href: "/case-studies/autumn",
        },
        wide: {
          src: "/media/autumn/crt-problem.avif",
          alt: "Autumn homepage on a CRT monitor, surrounded by Slack and GitHub messages about billing bugs",
          /* Crops a light line off the source's bottom edge. */
          zoom: "origin-top scale-[1.01]",
          sizes: sz("98vw", "145vw"),
        },
        tall: {
          src: "/media/autumn/code-stack.avif",
          alt: "Stack of autumn.ts code windows checking whether a user can access a feature",
        },
      },
      {
        study: {
          name: "Henry Labs",
          descriptor: "Checkout for AI shopping apps",
          lines: [
            "The brand had to be quiet inside another company's app and serious in a partner pitch. A month in, Henry Labs asked us to design its checkout and partner dashboard too.",
          ],
          href: "/case-studies/henrylabs",
        },
        wide: {
          src: "/media/henry-labs/70.avif",
          alt: "Henry Labs website feature section for building, monetizing and optimizing agentic commerce",
        },
        tall: {
          /* The middle one of the source's three posters, whole. */
          src: "/media/henry-labs/65.avif",
          alt: "Henry Labs poster reading 'Where intent becomes action.', a figure with a glowing screen inside the angular brand mark",
          zoom: "scale-[1.62]",
          sizes: sz("130vw", "360vw"),
        },
      },
      {
        study: {
          name: "CTGT",
          descriptor: "AI governance for banks and insurers · YC F24",
          lines: [
            "CTGT's customers are regulated, so they rarely let a vendor use their logo. Instead of a logo wall, we used endorsements with names, press logos and benchmarks with sources.",
          ],
          href: "/case-studies/ctgt",
        },
        /* Held at the top and enlarged: the source's output card carries
           placeholder text. */
        wide: {
          src: "/media/ctgt/policy-as-code.avif",
          alt: "CTGT policy-as-code diagram: policy documents feed the CTGT Policy Engine, over the models and cloud guardrails",
          position: "object-top",
          zoom: "desk:origin-top desk:scale-[1.07]",
          sizes: sz("68vw", "100vw"),
        },
        tall: {
          src: "/media/ctgt/phone-home.avif",
          alt: "CTGT homepage on a phone: 'The deterministic layer for frontier intelligence' with View the Research and Deploy the Platform buttons",
          sizes: sz(W.three, "100vw"),
        },
      },
    ],
  },
  /* Henry Labs' long quote is second, so it stands beside the two short ones. */
  reviews: [testimonials.monumint, testimonials.henrylabs, testimonials.autumn],
  /* 41 and 5.0: Contra, read 2026-12-23. 4: Monumint, Autumn, Henry Labs and
     CTGT, all on /clients. The $375M+ is sourced on the developer tools page. */
  stats: [
    { figure: "41", text: "hires on Contra, rated 5.0", units: 41 },
    { figure: "4", text: "clients in billing, checkout and bank software", units: 4 },
    { figure: "13", text: "YC clients", units: 13 },
    { figure: "$375M+", text: "raised by our clients" },
  ],
  proof: "PIXELUP LABS is a ten-person studio. We publish our prices.",
  /* A client pictured nowhere else on this page. */
  band: {
    src: "/media/sully/img-3.png",
    alt: "Sully.ai homepage hero projected on stage before an audience",
    credit: "Sully",
  },
  faq: [
    {
      q: "Is PIXELUP LABS a good branding and design agency for a fintech startup?",
      a: "PIXELUP LABS fits funded B2B fintechs, seed to Series C, [starting to sell to banks, platforms or finance teams](/blog/how-to-look-enterprise-ready). [Autumn](/case-studies/autumn), [Henry Labs](/case-studies/henrylabs) and [Monumint](/clients) have hired us.",
    },
    {
      q: "Who shouldn't hire PIXELUP LABS?",
      a: "Fintechs before product-market fit should use a template. Hire someone else if you're a bank, run a consumer banking app, need product UX for an app already at scale, or want regulated claims written or approved. PIXELUP LABS has no bank or neobank clients.",
    },
    {
      q: "How much does a fintech design agency cost?",
      a: "PIXELUP LABS charges [from $40k for a brand + website sprint](/blog/startup-rebrand-cost), and from $6k a month for a retainer. One-off product UI is quoted separately; ongoing product design runs on the retainer.",
    },
    {
      q: "Do you design fintech products, or only the brand and website?",
      a: "PIXELUP LABS designs all three, and your engineers build the product UI. Henry Labs hired us for its brand and website, then for its checkout and partner dashboard.",
    },
    {
      q: "What do you need from our compliance team?",
      a: "Before design starts, PIXELUP LABS needs the disclosures you already use, such as your partner bank's FDIC wording. We don't write or approve regulated claims, so your team signs off the final copy.",
    },
    {
      q: "Which fintech companies have you worked with?",
      a: "PIXELUP LABS designed the brand and website for [Monumint](/clients) (AI for banks and lenders), [Autumn](/case-studies/autumn) (billing) and [Henry Labs](/case-studies/henrylabs) (checkout). [CTGT](/case-studies/ctgt) isn't a fintech, but it sells to banks.",
    },
  ],
  close: {
    heading: "Selling to a bank next?",
    frame: {
      src: "/media/autumn/monitor.avif",
      alt: "Autumn homepage on a studio monitor: 'The drop-in billing layer for AI startups', brand identity and website by PIXELUP LABS",
      width: 2880,
      height: 1620,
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

export default function FintechPage() {
  return <IndustryPage page={page} />;
}
