"use client";

import { useEffect } from "react";
import { siteConfig } from "@/config/site";

const { default: defaultTheme, storageKey } = siteConfig.theme;

function apply(dark: boolean) {
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
}

/**
 * Sun/moon button. Icons swap with CSS (dark: variant), so there is no flash and no state
 * to hydrate. The colour fade itself comes from the @property transitions in globals.css. The visitor's choice is saved in localStorage.
 */
export function ThemeToggle() {
  // While the visitor has not chosen, follow the device setting if the site default is "system".
  useEffect(() => {
    if (defaultTheme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      try {
        if (localStorage.getItem(storageKey)) return;
      } catch {}
      apply(mq.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    apply(nextDark);
    try {
      localStorage.setItem(storageKey, nextDark ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-pill border border-line text-soft transition-colors hover:border-brand hover:text-fg xs:h-10 xs:w-10"
    >
      <span className="relative block h-5 w-5">
        {/* Sun: visible in dark mode (click to go light) */}
        <svg viewBox="0 0 24 24" className="absolute inset-0 h-5 w-5 rotate-90 scale-50 opacity-0 transition-all duration-300 dark:rotate-0 dark:scale-100 dark:opacity-100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        {/* Moon: visible in light mode (click to go dark) */}
        <svg viewBox="0 0 24 24" className="absolute inset-0 h-5 w-5 rotate-0 scale-100 opacity-100 transition-all duration-300 dark:-rotate-90 dark:scale-50 dark:opacity-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      </span>
    </button>
  );
}
