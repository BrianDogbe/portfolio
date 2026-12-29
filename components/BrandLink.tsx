"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";

export const SCROLL_TOP_FLAG = "bd-scroll-top";

// The logo always takes the visitor to the very top of the home page.
// On the home page it scrolls smoothly back up; from a project page it opens the home page at the top.
export function BrandLink() {
  const pathname = usePathname();

  function goHome(event: MouseEvent<HTMLAnchorElement>) {
    if (pathname === "/") {
      event.preventDefault();
      window.history.replaceState(null, "", "/");
      // Glide back up to the top; jump straight there for people who prefer reduced motion.
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
      return;
    }
    try {
      window.sessionStorage.setItem(SCROLL_TOP_FLAG, "1");
    } catch {
      // Storage can be unavailable (private mode); the normal navigation still goes to the top.
    }
  }

  return (
    <Link href="/" className="brand" aria-label="Brian Dela Dogbe, home page" onClick={goHome}>
      <span className="brand-mark" aria-hidden="true">
        BD
      </span>
      <span>Brian Dela Dogbe</span>
    </Link>
  );
}
