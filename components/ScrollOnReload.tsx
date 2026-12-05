"use client";

import { useLayoutEffect } from "react";

// Whenever the visitor refreshes the site, start again from the hero on the home page:
// a refreshed project page goes back to the home page, and a refreshed home page
// goes back to its top instead of the old scroll position or a #section.
export function ScrollOnReload() {
  useLayoutEffect(() => {
    const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    if (entry?.type !== "reload") return;
    window.history.scrollRestoration = "manual";

    if (window.location.pathname !== "/") {
      window.location.replace("/");
      return;
    }

    if (window.location.hash) {
      window.history.replaceState(null, "", "/");
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    const frame = window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return null;
}
