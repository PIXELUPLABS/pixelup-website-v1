"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "./ArrowIcon";

const arrowButton =
  "flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] bg-button-dark text-white transition-opacity hover:opacity-80 disabled:cursor-default disabled:opacity-30";

/**
 * The track and controls of ClientReviews. The slides are the server-rendered
 * <li>s it is handed: a native scroll-snap row (so touch swipes and trackpads
 * work with no script), two slides to a view from desk up and one below it.
 * The arrows move a full view, and the mono counter gives the first slide in
 * view out of the total.
 */
export function ReviewSlider({
  count,
  controlsClassName,
  counterClassName,
  arrowsClassName,
  children,
}: {
  /** Number of review slides, not counting a trailing filler slide. */
  count: number;
  /** The controls row and its two cells, sized like the slides above them. */
  controlsClassName: string;
  counterClassName: string;
  arrowsClassName: string;
  children: React.ReactNode;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [first, setFirst] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      // The slide whose left edge is nearest the track's: slides can differ
      // in width (45/55 pairs), so this does not divide by one slide width.
      // Measured against the track's own left edge, not offsetLeft, whose
      // reference box is the nearest positioned ancestor, not the track.
      const trackLeft = el.getBoundingClientRect().left;
      const distances = Array.from(el.children).map((slide) =>
        Math.abs(slide.getBoundingClientRect().left - trackLeft),
      );
      const nearest = distances.indexOf(Math.min(...distances));
      setFirst(Math.min(nearest, count - 1));
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [count]);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // An absolute target, a whole number of views along: a relative scrollBy
    // drifts when clicked again mid-animation and can stall on a snap point.
    const view = Math.round(el.scrollLeft / el.clientWidth) + direction;
    el.scrollTo({ left: view * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <>
      <ul
        ref={track}
        tabIndex={0}
        aria-label="Client reviews"
        className="no-scrollbar flex list-none snap-x snap-mandatory overflow-x-auto border-t-[0.5px] border-hairline outline-none"
      >
        {children}
      </ul>
      <div className={`flex border-t-[0.5px] border-hairline ${controlsClassName}`}>
        <div className={`flex items-center ${counterClassName}`}>
          <p aria-live="polite" className="font-mono text-[12px] leading-none text-white">
            {pad(first + 1)}
            <span className="text-white/40"> / {pad(count)}</span>
          </p>
        </div>
        <div className={`flex items-center justify-end gap-2 ${arrowsClassName}`}>
          <button
            type="button"
            aria-label="Previous reviews"
            disabled={first === 0}
            onClick={() => move(-1)}
            className={arrowButton}
          >
            <span className="rotate-180">
              <ArrowIcon />
            </span>
          </button>
          <button
            type="button"
            aria-label="Next reviews"
            disabled={atEnd}
            onClick={() => move(1)}
            className={arrowButton}
          >
            <ArrowIcon />
          </button>
        </div>
      </div>
    </>
  );
}
