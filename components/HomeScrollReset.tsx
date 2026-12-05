"use client";

import { useLayoutEffect } from "react";
import { SCROLL_TOP_FLAG } from "@/components/BrandLink";

// When the visitor arrives from the logo, make sure the home page opens at the very top.
export function HomeScrollReset() {
  useLayoutEffect(() => {
    let fromLogo = false;
    try {
      fromLogo = window.sessionStorage.getItem(SCROLL_TOP_FLAG) === "1";
      window.sessionStorage.removeItem(SCROLL_TOP_FLAG);
    } catch {
      return;
    }
    if (!fromLogo) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    const frame = window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return null;
}
