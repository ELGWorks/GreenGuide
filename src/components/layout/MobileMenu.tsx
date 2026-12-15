"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** The only client JS in the header: a small, accessible hamburger menu. */
export function MobileMenu({
  items,
  cta,
}: {
  items: readonly { label: string; href: string }[];
  cta?: { label: string; href: string } | null;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    // Close the menu if the screen grows to desktop width
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && close();
    mq.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open, close]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-pill border border-line"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        data-lenis-prevent
        className="absolute inset-x-0 top-full max-h-[calc(100svh-3.5rem)] overflow-y-auto overscroll-contain border-b border-line bg-ink/95 backdrop-blur"
      >
        <ul className="mx-auto flex max-w-6xl flex-col px-3 py-2 xs:px-4 sm:px-6">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={close}
                className="block rounded-field px-3 py-3 text-base font-medium text-soft hover:bg-fg/5 hover:text-fg"
              >
                {item.label}
              </a>
            </li>
          ))}
          {cta ? (
            <li className="px-3 pb-3 pt-2">
              <a
                href={cta.href}
                onClick={close}
                className="flex w-full items-center justify-center rounded-pill bg-brand px-4 py-3 text-base font-medium text-on-brand hover:bg-brand-dark"
              >
                {cta.label}
              </a>
            </li>
          ) : null}
        </ul>
      </nav>
    </div>
  );
}
