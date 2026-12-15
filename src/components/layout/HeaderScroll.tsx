"use client";

import { useEffect } from "react";

/** Flips the header from see-through (over the poster hero) to solid once the page scrolls. No visible output. */
export function HeaderScroll() {
  useEffect(() => {
    const el = document.getElementById("site-header");
    if (!el) return;
    const update = () => el.setAttribute("data-top", window.scrollY < 24 ? "true" : "false");
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return null;
}