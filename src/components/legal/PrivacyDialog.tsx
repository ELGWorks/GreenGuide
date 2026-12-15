"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useLenis } from "lenis/react";

const HASH = "#privacy";

/**
 * Privacy Notice as a popup on the same page (keeps the site a true single-page app).
 * Any link to "#privacy" opens it, and https://yourdomain.com/#privacy opens it on load.
 * The notice text is rendered on the server and lives in the HTML; this only shows/hides it.
 */
export function PrivacyDialog({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const sync = () => {
      const dialog = ref.current;
      if (!dialog) return;
      if (window.location.hash === HASH) {
        if (!dialog.open) dialog.showModal();
        lenis?.stop(); // freeze page scroll behind the popup
      } else if (dialog.open) {
        dialog.close();
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [lenis]);

  const onClose = () => {
    lenis?.start();
    if (window.location.hash === HASH) {
      // Clean the URL without adding a history entry or scrolling.
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  return (
    <dialog
      id="privacy"
      ref={ref}
      aria-labelledby="privacy-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      data-lenis-prevent
      className="m-auto max-h-[90svh] w-[min(94vw,48rem)] overflow-y-auto overscroll-contain rounded-2xl border border-line bg-ink p-0 text-fg backdrop:bg-black/70"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-ink/95 px-4 py-3 backdrop-blur sm:px-6">
        <h2 id="privacy-title" className="text-lg font-extrabold sm:text-xl">
          Privacy Notice
        </h2>
        <form method="dialog">
          <button
            aria-label="Close privacy notice"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-xl leading-none hover:border-brand hover:text-brand"
          >
            &times;
          </button>
        </form>
      </div>
      <div className="px-4 py-6 sm:px-6">{children}</div>
    </dialog>
  );
}
