"use client";

import Image from "next/image";
import strip from "@/public/media/trusted-strip.png";

// Individual logos appended after the baked strip image. Heights are tuned
// per mark so they sit optically level with the strip's wordmarks (~16px).
const extraLogos = [
  // 143x24 header wordmark from chatbase.co (2026-12-17). The mark fills the
  // full box, so 14px puts its letters level with the strip's wordmarks.
  { src: "/media/logos/clients/chatbase.svg", alt: "Chatbase", height: "h-[14px]" },
  // { src: "/media/logos/pogo.svg", alt: "Pogo", height: "h-[18px]" },
  // { src: "/media/logos/streamline.svg", alt: "Streamline", height: "h-4" },
  // { src: "/media/logos/bland.svg", alt: "Bland", height: "h-[15px]" },
  // { src: "/media/logos/sainapse.svg", alt: "Sainapse", height: "h-4" },
];

/** One client wordmark for the `logos` variant. width and height are the
    SVG's viewBox, so next/image keeps its aspect ratio. heightClass is a
    Tailwind height, tuned per mark so the row reads optically level. */
export interface StripLogo {
  src: string;
  alt: string;
  width: number;
  height: number;
  heightClass: string;
}

// The marquee slows to half speed on hover, as it always has.
function slowDown(e: React.MouseEvent<HTMLDivElement>) {
  const animation = e.currentTarget.getAnimations()[0];
  if (animation) animation.playbackRate = 0.5;
}
function resume(e: React.MouseEvent<HTMLDivElement>) {
  const animation = e.currentTarget.getAnimations()[0];
  if (animation) animation.playbackRate = 1;
}

const marqueeFrame =
  "relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]";

function LogoImage({ logo }: { logo: StripLogo }) {
  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      className={`${logo.heightClass} w-auto shrink-0 opacity-70 brightness-0 invert`}
    />
  );
}

export function TrustedStrip({
  label = "Trusted by market leaders",
  logos,
}: {
  /** The small label above the marquee. */
  label?: string;
  /** Separate SVG wordmarks in place of the baked strip image (an industry
      page's own clients, /industry/developer-tools). They scroll like the strip, and sit
      still in a wrapped row under reduced motion. */
  logos?: StripLogo[];
} = {}) {
  if (logos && logos.length > 0) {
    return (
      <div className="flex flex-col gap-3">
        <p className="text-[12px] text-label-grey">{label}</p>
        {/* Two copies for the loop, each with its own trailing gap (mr-6 =
            gap-6), so translateX(-50%) is exactly one repeat. The copy's
            wrapper is aria-hidden; both keep real alt text, because Bing's
            site scan reports alt="" as missing. */}
        <div className={`${marqueeFrame} motion-reduce:hidden`}>
          <div
            className="flex w-max animate-[marquee_30s_linear_infinite]"
            onMouseEnter={slowDown}
            onMouseLeave={resume}
          >
            {[0, 1].map((i) => (
              <div key={i} aria-hidden={i === 1} className="mr-6 flex items-center gap-6">
                {logos.map((logo) => (
                  <LogoImage key={logo.src} logo={logo} />
                ))}
              </div>
            ))}
          </div>
        </div>
        {/* Reduced motion: every logo visible at once. display:none keeps
            whichever version is hidden out of the accessibility tree. */}
        <div className="hidden flex-wrap items-center gap-x-6 gap-y-3 motion-reduce:flex">
          {logos.map((logo) => (
            <LogoImage key={logo.src} logo={logo} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-[12px] text-label-grey">{label}</p>
      {/* Horizontal marquee — the repeat block (strip + extra logos) is
          duplicated for a seamless loop. */}
      <div className={marqueeFrame}>
        {/* Each copy carries its own trailing gap so translateX(-50%) equals
            exactly one repeat period. gap/margin match the strip's internal
            logo spacing so the seams read like just another gap. Both copies
            carry the same alt (Bing's site scan reports alt="" as missing);
            the duplicate's wrapper is aria-hidden, so screen readers read
            the logos once. */}
        <div
          className="flex w-max animate-[marquee_30s_linear_infinite]"
          onMouseEnter={slowDown}
          onMouseLeave={resume}
        >
          {[0, 1].map((i) => (
            <div
              key={i}
              aria-hidden={i === 1}
              className="mr-3 flex items-center gap-3"
            >
              <Image
                src={strip}
                alt="Logos: Razorpay, Pogo, Bland, Sainapse, Greptile, Revyl and Streamline"
                className="h-6 w-auto opacity-70"
                priority
              />
              {/* Source files are dark wordmarks, so they are flattened to
                  white to match the strip. Same alt on both copies, as
                  above. */}
              {extraLogos.map((logo) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={logo.src}
                  src={logo.src}
                  alt={logo.alt}
                  className={`${logo.height} w-auto opacity-70 brightness-0 invert`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
