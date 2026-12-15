"use client";

import "lenis/dist/lenis.css";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, type ReactNode } from "react";

/**
 * Takes over in-page links (#about, #contact, the skip link...):
 * cancels the browser's instant jump, glides with Lenis, keeps the URL hash
 * in sync and moves keyboard focus to the target section.
 * The header offset comes from `scroll-padding-top` in globals.css.
 */
/** Gentle ease in and out for menu-click scrolling, so it glides instead of snapping to a stop. */
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function AnchorLinks() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href^='#']");
      if (!link) return;

      const hash = link.getAttribute("href") ?? "";
      if (hash.length < 2) return;
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      // Popups (e.g. the Privacy Notice dialog) open through the hashchange event, not by scrolling.
      if (target instanceof HTMLDialogElement) return;

      e.preventDefault();
      lenis.scrollTo(target, { duration: 1.6, easing: easeInOutCubic });
      history.replaceState(null, "", hash);

      // Keyboard / screen-reader users land on the section, not just near it.
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);

  return null;
}

/**
 * Smooth scrolling with Lenis (~3 KB gzipped).
 * - Mouse wheel / trackpad scrolling is smoothed; touch devices keep native scrolling.
 * - Automatically switched off for people who prefer reduced motion (built into Lenis).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: 0.07, // wheel/trackpad glide: lower = floatier and slower, higher = snappier (0.1 is the default feel)
        wheelMultiplier: 0.9,
        respectReducedMotion: true,
      }}
    >
      <AnchorLinks />
      {children}
    </ReactLenis>
  );
}
