"use client";

import { useEffect, useRef, useState } from "react";

export type Chapter = { id: string; name: string };

const mono = "font-mono text-[12px] font-medium uppercase leading-none tracking-[0.04em]";

/**
 * The thin bar that sticks under the Navbar from the first chapter to the
 * last: one jump link per chapter, by name, the one in view at full strength,
 * over the bar's one hairline, which fills with reading progress. Rebuilt in
 * Tailwind from the 2026 case-study layout's CaseBar (components/next/case).
 *
 * From the desk breakpoint up the names sit in one row with a "03 / 10"
 * counter on the left. Below it the row is a swipe rail of "03 Who it's for"
 * links that keeps the current chapter at its left edge.
 *
 * The chapter comes from the sections' positions, read in one scroll
 * listener throttled with requestAnimationFrame, which also moves the rule.
 * It is a <nav>, so its words are navigation and not page copy.
 */
export function ChapterBar({ chapters }: { chapters: Chapter[] }) {
  const fill = useRef<HTMLSpanElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const sections = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (fill.current) {
        fill.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      }
      // A chapter is current once its top has passed the line under the bar.
      let current = -1;
      sections.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= 140) current = i;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [chapters]);

  // Below desk the row scrolls sideways: bring the current chapter to its
  // left edge. scrollTo on the row itself, so the page never moves.
  useEffect(() => {
    const row = list.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const item = row.children[Math.max(active, 0)] as HTMLElement | undefined;
    if (!item) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({ left: item.offsetLeft, behavior: calm ? "auto" : "smooth" });
  }, [active]);

  const total = String(chapters.length).padStart(2, "0");

  return (
    <nav
      aria-label="Chapters"
      className="sticky top-16 z-[5] -mx-4 box-content h-10 border-b-[0.5px] border-hairline bg-base desk:-mx-5"
    >
      <div className="flex h-full items-center justify-between gap-6 desk:px-5">
        {/* The links carry the same state (aria-current), so this counter is
            for the eye only. */}
        <p aria-hidden="true" className={`${mono} hidden shrink-0 tabular-nums desk:block`}>
          {active >= 0 ? (
            <span className="text-white">
              {String(active + 1).padStart(2, "0")}
              <span className="text-white/50"> / {total}</span>
            </span>
          ) : (
            <span className="text-label-grey">Chapters</span>
          )}
        </p>
        <ol
          ref={list}
          className="no-scrollbar relative flex h-full min-w-0 flex-1 items-stretch overflow-x-auto desk:-mr-3 desk:flex-none desk:overflow-visible"
        >
          {chapters.map((c, i) => (
            <li key={c.id} className="h-full flex-none">
              <a
                href={`#${c.id}`}
                aria-current={i === active ? "location" : undefined}
                className={`${mono} flex h-full items-center gap-2 whitespace-nowrap px-4 outline-none transition-colors duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] focus-visible:text-white focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-white desk:px-3 ${
                  i === active ? "text-white" : "text-label-grey hover:text-white/80"
                }`}
              >
                <span className="tabular-nums desk:hidden">{String(i + 1).padStart(2, "0")}</span>
                {c.name}
              </a>
            </li>
          ))}
        </ol>
      </div>
      <span aria-hidden="true" className="absolute inset-x-0 -bottom-px block h-px overflow-hidden">
        <span ref={fill} className="block h-full origin-left bg-white" style={{ transform: "scaleX(0)" }} />
      </span>
    </nav>
  );
}
