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

export function TrustedStrip() {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[12px] text-label-grey">Trusted by market leaders</p>
      {/* Horizontal marquee — the repeat block (strip + extra logos) is
          duplicated for a seamless loop. */}
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {/* Each copy carries its own trailing gap so translateX(-50%) equals
            exactly one repeat period. gap/margin match the strip's internal
            logo spacing so the seams read like just another gap. Both copies
            carry the same alt (Bing's site scan reports alt="" as missing);
            the duplicate's wrapper is aria-hidden, so screen readers read
            the logos once. */}
        <div
          className="flex w-max animate-[marquee_30s_linear_infinite]"
          onMouseEnter={(e) => {
            const animation = e.currentTarget.getAnimations()[0];
            if (animation) animation.playbackRate = 0.5;
          }}
          onMouseLeave={(e) => {
            const animation = e.currentTarget.getAnimations()[0];
            if (animation) animation.playbackRate = 1;
          }}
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
