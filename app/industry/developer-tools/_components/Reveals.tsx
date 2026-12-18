"use client";

import { useEffect } from "react";

/**
 * Arrival motion for every [data-rv] frame on the page: a curtain inside the
 * frame lifts (so the picture unmasks upward) while the image settles from
 * scale 1.06, once, as the frame enters. [data-draw] charts (the week scale)
 * get the same hide-then-show switch; the page's CSS draws them.
 *
 * The frame itself is never clipped or hidden. An element clipped to nothing
 * does not report as intersecting, so the observer watches the unclipped
 * frame and the page's CSS moves the curtain and the image inside it.
 *
 * The server HTML is the finished state. The hidden state is only set here,
 * after mount, on frames still below the fold, so the page is complete with
 * JavaScript off, and nothing is hidden at all under reduced motion.
 */
export function Reveals() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frames = [...document.querySelectorAll<HTMLElement>("[data-rv]")];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.rv = "show";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const frame of frames) {
      const box = frame.getBoundingClientRect();
      // Already on screen: leave it. Off to the side in a swipe rail: leave it
      // too, since it only meets the window when the rail is swiped.
      if (box.top < window.innerHeight * 0.92) continue;
      if (box.left >= window.innerWidth || box.right <= 0) continue;
      frame.dataset.rv = "hide";
      observer.observe(frame);
    }
    // Drawn charts ([data-draw]) play the same way, but start once a third of
    // the chart is on screen, so its first rows are not drawn out of view.
    const charts = [...document.querySelectorAll<HTMLElement>("[data-draw]")];
    const drawObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.draw = "show";
          drawObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.3 },
    );
    for (const chart of charts) {
      if (chart.getBoundingClientRect().top < window.innerHeight * 0.92) continue;
      chart.dataset.draw = "hide";
      drawObserver.observe(chart);
    }
    return () => {
      observer.disconnect();
      drawObserver.disconnect();
      for (const frame of frames) frame.dataset.rv = "show";
      for (const chart of charts) chart.dataset.draw = "show";
    };
  }, []);

  return null;
}
