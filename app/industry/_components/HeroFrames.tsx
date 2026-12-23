"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";

export type HeroFrame = { src: string; alt: string; credit: string; position?: string; video?: string };

const mono = "font-mono text-[12px] font-medium uppercase leading-[1.3] tracking-[0.04em]";

/** A loop laid over its still. It loads and plays only while its frame is the
    one on screen, so it never competes with the first image. */
function HeroVideo({ src, active, className }: { src: string; active: boolean; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!active) {
      video.pause();
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    video.currentTime = 0;
    video.play().catch(() => {});
  }, [active]);
  return <video ref={ref} src={src} aria-hidden="true" muted loop playsInline preload="none" className={className} />;
}

/**
 * The hero frame: same-size frames stacked and cross-faded every `interval`
 * ms (the site's CrossfadeImages, with `fill` so the frame can be squarer on
 * a phone and each image can keep its own object-position), over one credit
 * row that names the client on screen and counts the frames (drawn from data
 * attributes, so the counter adds no words). The first image is the page's one LCP
 * candidate.
 *
 * The fade waits while the frame is off screen, the tab is hidden or the
 * pointer rests on it. Reduced motion rests on the first frame.
 */
export function HeroFrames({
  frames,
  sizes,
  interval = 5000,
  className = "",
}: {
  frames: HeroFrame[];
  sizes: string;
  interval?: number;
  /** The frame's own classes: its aspect ratio and bleed. */
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = box.current;
    let inView = true;
    let hovered = false;
    const observer =
      el && "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
          })
        : null;
    if (el) observer?.observe(el);
    const enter = () => {
      hovered = true;
    };
    const leave = () => {
      hovered = false;
    };
    el?.addEventListener("pointerenter", enter);
    el?.addEventListener("pointerleave", leave);
    const id = window.setInterval(() => {
      if (document.hidden || !inView || hovered) return;
      setActive((i) => (i + 1) % frames.length);
    }, interval);
    return () => {
      window.clearInterval(id);
      observer?.disconnect();
      el?.removeEventListener("pointerenter", enter);
      el?.removeEventListener("pointerleave", leave);
    };
  }, [frames.length, interval]);

  return (
    <figure>
      <div ref={box} className={`relative overflow-hidden bg-white/[0.04] ${className}`}>
        {frames.map((frame, i) => {
          const layer = `object-cover transition-opacity duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] motion-reduce:transition-none ${frame.position ?? ""} ${
            i === active ? "opacity-100" : "opacity-0"
          }`;
          return (
            <Fragment key={frame.src}>
              <Image
                src={frame.src}
                alt={frame.alt}
                aria-hidden={i === active ? undefined : true}
                fill
                sizes={sizes}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                className={layer}
              />
              {frame.video && (
                <HeroVideo
                  src={frame.video}
                  active={i === active}
                  className={`absolute inset-0 h-full w-full ${layer}`}
                />
              )}
            </Fragment>
          );
        })}
      </div>
      <figcaption className={`${mono} flex items-baseline justify-between gap-4 pt-2.5 text-label-grey`}>
        <span>{frames[active].credit}</span>
        <span
          aria-hidden="true"
          data-n={String(active + 1).padStart(2, "0")}
          data-of={` / ${String(frames.length).padStart(2, "0")}`}
          className="tabular-nums text-white before:content-[attr(data-n)] after:text-white/50 after:content-[attr(data-of)]"
        />
      </figcaption>
    </figure>
  );
}
