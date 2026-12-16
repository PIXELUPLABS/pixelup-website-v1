"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CallButton } from "./CallButton";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { jumpToReviews, reviewsHref } from "./reviews-anchor";

export const navLinks: { label: string; href: string | null }[] = [
  // { label: "About", href: null },
  // { label: "YC Partner", href: null },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Explorations", href: "/explorations" },
  { label: "Clients", href: "/clients" },
  // { label: "Services", href: null },
  // Blog was here until 2026-12-02; it stays in the Footer.
  { label: "Testimonials", href: reviewsHref },
];

/**
 * Full-width sticky top bar, separate from LeftNav's own logo/header.
 * Fixed at h-16 — LeftNav's sticky offset (see its `sticky` prop) is
 * computed against this exact height, so changing it here means updating
 * that offset too. Solid bg-base at every scroll position.
 */
export function Navbar() {
  const pathname = usePathname();
  // /partner's hero glow starts in the header, so the bar takes its blue,
  // run to the screen edges past SiteFrame's 1800px cap like the glow itself.
  const background =
    pathname === "/partner"
      ? "bg-header-blue before:absolute before:top-0 before:left-1/2 before:-bottom-[0.5px] before:-z-10 before:w-screen before:-translate-x-1/2 before:border-b-[0.5px] before:border-hairline before:bg-header-blue"
      : "bg-base";

  return (
    <header className={`sticky top-0 z-30 h-16 border-b-[0.5px] border-hairline ${background}`}>
      <div className="flex h-full items-center justify-between gap-6 px-4 desk:px-5">
        <Logo />
        {/* Right-hand group: links (desk), the Book a call button, then the
            mobile hamburger. Not positioned, on purpose: MobileMenu's panel is
            absolutely placed against the header itself. */}
        <div className="flex items-center gap-3 desk:gap-6">
          <nav aria-label="Primary" className="hidden items-center gap-6 desk:flex">
            {navLinks.map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(event) => jumpToReviews(event, item.href)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`-mx-1.5 -my-1 px-0.5 py-px font-display text-[13px] font-medium uppercase tracking-[-0.02em] transition-colors hover:bg-accent ${
                    pathname === item.href
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  key={item.label}
                  className="cursor-default font-display text-[13px] font-medium uppercase tracking-[-0.02em] text-white/30"
                >
                  {item.label}
                </span>
              )
            )}
          </nav>
          {/* On every page but /call, which is already the booking page. */}
          {pathname !== "/call" && <CallButton size="nav" />}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
