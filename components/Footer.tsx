import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SocialLinks } from "@/components/SocialLinks";
import { copyrightYear } from "@/lib/copyright-year";
import navLogo from "@/public/media/pixelup-logo.svg";
import unionMark from "@/public/media/Vector.svg";

const JOIN_THE_TEAM_URL = "https://tally.so/r/xXE7ry";
const TESTIMONIALS_URL = "https://contra.com/daksh_aswal_dt5tfn27/reviews";
const DESIGN_FOR_B2B_URL = "https://designforb2b.com";

const caseStudies = [
  { name: "Greptile", slug: "greptile" },
  { name: "Henry Labs", slug: "henrylabs" },
  { name: "Replay", slug: "replay" },
  { name: "FuseAI", slug: "fuseai" },
  { name: "Sainapse", slug: "sainapse" },
  { name: "Sully", slug: "sully" },
  { name: "Streamline", slug: "streamline" },
  { name: "CTGT", slug: "ctgt" },
  { name: "Valley", slug: "valley" },
  { name: "Zenact", slug: "zenact" },
  { name: "Autumn", slug: "autumn" },
] as const;

// One line per live industry page (app/industry/<slug>). Add a page here when
// it ships, never before: the column only links to pages that exist.
const industries = [
  { name: "AI", slug: "ai" },
  { name: "SaaS", slug: "saas" },
  { name: "Developer tools", slug: "developer-tools" },
] as const;

const quickLinks = [
  { name: "Explorations", href: "/explorations" },
  { name: "Clients", href: "/clients" },
  { name: "Blog", href: "/blog" },
  { name: "FAQ", href: "/faq" },
  { name: "Partner", href: "/partner" },
] as const;

// Outer <footer> has no padding of its own, ever — it always fills exactly
// whatever container it's placed in, the same way every other section
// (BlogList, AuditForm, CaseSection, ...) does. The inner div below is what
// insets the bordered/partitioned card from those outer edges.
export function Footer() {
  return (
    <footer className="relative w-full desk:h-140">
      {/* Inner div: spacing from the outer footer on every side except the
          top (flush there) — desktop only. On mobile the card goes flush
          left/right too, since the wrapper at each call site already
          cancels the page row's own p-5 there. */}
      <div className="relative pb-5 desk:h-full desk:px-5">
        <div className="@container flex h-full flex-col border-[0.5px] border-hairline desk:grid desk:grid-rows-[3fr_1fr]">
          <div className="grid grid-cols-1 divide-y divide-hairline desk:grid-cols-4 desk:divide-x-0 desk:@min-[880px]:grid-cols-5 desk:divide-y-0">
            <div className="flex flex-col gap-6 p-6 desk:h-full desk:justify-between">
              <div className="flex flex-col gap-6">
                <Image src={navLogo} alt="PIXELUP LABS" className="h-8 w-8" />
                <p className="font-normal text-white">
                  We position your brand to <br /> match your ambition
                </p>
              </div>
              <p className="text-[12px] font-normal text-white">
                ©{copyrightYear} PIXELUP LABS
              </p>
            </div>
            <div className="flex flex-col gap-8 p-6 desk:h-full desk:justify-between desk:border-l-[0.5px] desk:border-hairline">
              <div className="flex flex-col gap-8">
                <p className="text-[12px] font-medium uppercase tracking-[0.04em] text-label-grey">
                  Quick Links
                </p>
                <div className="flex flex-col gap-2">
                  {quickLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="w-fit text-[14px] font-normal text-white"
                    >
                      {link.name}
                    </Link>
                  ))}
                  <a
                    href={JOIN_THE_TEAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit text-[14px] font-normal text-white"
                  >
                    Careers
                  </a>
                  <a
                    href={TESTIMONIALS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit text-[14px] font-normal text-white"
                  >
                    Testimonials
                  </a>
                  {/* Our own directory site: no noreferrer, so its DataFast
                      sees pixeluplabs.com as the referrer. */}
                  <a
                    href={DESIGN_FOR_B2B_URL}
                    target="_blank"
                    rel="noopener"
                    className="w-fit text-[14px] font-normal text-white"
                  >
                    Best B2B Websites
                  </a>
                </div>
              </div>
              {/* Pinned to the bottom-left of this column by the parent's
                  desk:justify-between. On mobile the column has no fixed
                  height, so the row simply follows the list. */}
              <SocialLinks />
            </div>
            {/* Case studies and industries share one column until the footer
                card is 880px wide (the homepage's footer sits beside its
                sidebar and is narrower at 1200), then split into two:
                `contents` drops the wrapper so each block is its own column. */}
            <div className="flex flex-col gap-10 p-6 desk:h-full desk:@min-[880px]:contents">
              <div className="flex flex-col gap-8 desk:@min-[880px]:h-full desk:@min-[880px]:p-6">
                <p className="text-[12px] font-medium uppercase tracking-[0.04em] text-label-grey">
                  Case Studies
                </p>
                <div className="flex flex-col gap-2">
                  {caseStudies.map((study) => (
                    <Link
                      key={study.name}
                      href={`/case-studies/${study.slug}`}
                      className="w-fit text-[14px] font-normal text-white"
                    >
                      {study.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-8 desk:@min-[880px]:h-full desk:@min-[880px]:p-6">
                <p className="text-[12px] font-medium uppercase tracking-[0.04em] text-label-grey">
                  Industries
                </p>
                <div className="flex flex-col gap-2">
                  {industries.map((industry) => (
                    <Link
                      key={industry.slug}
                      href={`/industry/${industry.slug}`}
                      className="w-fit text-[14px] font-normal text-white"
                    >
                      {industry.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-8 p-6 desk:h-full desk:justify-between desk:border-l-[0.5px] desk:border-hairline">
              <div className="flex flex-col gap-8">
                {/* No uppercase column label here (unlike the other two columns) —
                    the copy names the offer itself. text-pretty keeps the
                    last line from dropping to a single orphaned word. Signups
                    still land in the newsletter list, then go on to
                    designforb2b.com, the library the copy promises. */}
                <p className="text-pretty text-[14px] font-normal leading-[150%] text-white/60">
                  110+ B2B websites that convert, broken down section by
                  section.
                </p>
                <NewsletterForm redirectTo={DESIGN_FOR_B2B_URL} />
              </div>
              {/* Muted so it reads as a legal footnote under the signup rather
                  than a link in the newsletter copy. Pinned to the bottom on
                  desktop by justify-between; follows the form on mobile. */}
              <Link
                href="/privacy"
                className="w-fit text-[12px] font-normal text-white/60"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
          <div className="flex w-full items-center border-t-[0.5px] border-hairline p-6">
            <Image
              src={unionMark}
              alt="PIXELUP LABS"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
