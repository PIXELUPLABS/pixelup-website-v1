"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowIcon } from "@/components/ArrowIcon";

const mono = "font-mono text-[12px] font-medium uppercase leading-none tracking-[0.04em]";
const button =
  "flex h-10 w-10 items-center justify-center border-[0.5px] border-hairline text-white transition-[background-color,opacity] duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:bg-white/10 aria-disabled:pointer-events-none aria-disabled:opacity-30 outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white";

/**
 * "What we design" as a row of wide slides that scrolls sideways (Arjun,
 * 2026-12-18: "lets turn this into a slider ... using landscape visuals").
 *
 * `head` is the chapter's heading block, placed in columns 1-5 of the page's
 * 8-column grid; the slides' names (`tabs`), each a button that moves to its
 * slide, and the two buttons sit in columns 6-8 of the same row. Below desk
 * the names have the row to themselves. The row runs to both page edges. From desk up each slide is five
 * columns wide and starts on column 1, so the next one starts on column 6;
 * at the end of the row the last slide sits in columns 4-8. Below desk a
 * slide is 86% of the screen, so the next one shows at the edge.
 *
 * The reviews use it too when a page has three or more, one to a view.
 *
 * It is ordinary horizontal scrolling with snap points: swipe, trackpad,
 * the arrow keys once the row has focus, or the buttons, which move one
 * slide (instantly under reduced motion). The slides are server-rendered
 * <li>s, so every slide and link is in the HTML; without script the row
 * still scrolls.
 */
export function Slider({
  head,
  label,
  tabs,
  children,
}: {
  head: ReactNode;
  label: string;
  /** One short name per slide, in order. */
  tabs: string[];
  children: ReactNode;
}) {
  const id = useId();
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const row = track.current;
    if (!row) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const slides = row.children;
      if (slides.length < 2) return;
      const step = (slides[1] as HTMLElement).offsetLeft - (slides[0] as HTMLElement).offsetLeft;
      const end = row.scrollLeft >= row.scrollWidth - row.clientWidth - 2;
      setAtEnd(end);
      setIndex(end ? slides.length - 1 : Math.round(row.scrollLeft / step));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    row.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      row.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Moves to a slide by its position; past either end it stays put.
  const go = (to: number) => {
    const row = track.current;
    if (!row) return;
    const slides = row.children;
    const target = slides[Math.min(Math.max(to, 0), slides.length - 1)] as HTMLElement | undefined;
    if (!target) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({
      left: target.offsetLeft - (slides[0] as HTMLElement).offsetLeft,
      behavior: calm ? "auto" : "smooth",
    });
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-x-5 gap-y-6 desk:grid-cols-8 desk:items-end">
        {head}
        <div className="flex items-center justify-between desk:col-span-3 desk:col-start-6">
          <ul aria-label="Go to a slide" className="-mx-2 flex max-desk:grow max-desk:justify-between desk:gap-1">
            {tabs.map((tab, i) => (
              <li key={tab}>
                <button
                  type="button"
                  aria-controls={id}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => go(i)}
                  className={`${mono} flex min-h-10 cursor-pointer items-center whitespace-nowrap px-2 text-white/50 transition-colors duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:text-white aria-[current=true]:text-white outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-white`}
                >
                  {tab}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex gap-2 max-desk:hidden">
            <button
              type="button"
              aria-controls={id}
              aria-label="Previous slide"
              aria-disabled={index === 0}
              onClick={() => go(index - 1)}
              className={button}
            >
              <span className="rotate-180">
                <ArrowIcon size={14} />
              </span>
            </button>
            <button
              type="button"
              aria-controls={id}
              aria-label="Next slide"
              aria-disabled={atEnd}
              onClick={() => go(index + 1)}
              className={button}
            >
              <ArrowIcon size={14} />
            </button>
          </div>
        </div>
      </div>
      <ul
        id={id}
        ref={track}
        aria-label={label}
        tabIndex={0}
        className="no-scrollbar relative -mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 outline-none focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-white desk:-mx-5 desk:mt-10 desk:gap-5 desk:scroll-px-5 desk:px-5"
      >
        {children}
      </ul>
    </>
  );
}
