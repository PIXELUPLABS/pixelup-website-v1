import type { MouseEvent } from "react";

/** The id ClientReviews puts on its section. */
export const reviewsId = "reviews";

/**
 * The nav's "Testimonials" link. There is no testimonials page: the link goes
 * to the ClientReviews section, which is on every page but /call. From a page
 * without it (/call, /explorations, /referral, /privacy), the homepage's.
 */
export const reviewsHref = `/#${reviewsId}`;

/**
 * Click handler for nav links: when the link is the Testimonials one and the
 * current page has the reviews section, scroll to it here instead of leaving
 * for the homepage. Any other link, or a page without the section, navigates
 * as normal.
 */
export function jumpToReviews(event: MouseEvent<HTMLAnchorElement>, href: string | null) {
  if (href !== reviewsHref) return;
  const section = document.getElementById(reviewsId);
  if (!section) return;
  event.preventDefault();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${reviewsId}`);
}
