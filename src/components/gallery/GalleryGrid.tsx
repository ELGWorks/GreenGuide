"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { useRef, useState } from "react";
import type { ImageRef } from "@/config/site";

/**
 * Image grid + lightbox using the native <dialog> element
 * (built-in focus trap, Escape to close, no library needed).
 */
export function GalleryGrid({ items }: { items: readonly ImageRef[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);

  const lenis = useLenis();

  const openAt = (index: number) => {
    setActive(index);
    lenis?.stop(); // freeze page scroll behind the lightbox
    dialogRef.current?.showModal();
  };
  const step = (dir: 1 | -1) => setActive((i) => (i + dir + items.length) % items.length);
  const current = items[active];

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4">
        {items.map((item, i) => (
          <li key={item.src}>
            <button
              type="button"
              onClick={() => openAt(i)}
              aria-label={`View larger: ${item.alt}`}
              className="group block w-full overflow-hidden rounded-card border border-line bg-surface"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                // Only the first row loads eagerly; everything else is lazy by default.
                priority={false}
                sizes="(min-width: 1152px) 360px, (min-width: 640px) 33vw, 50vw"
                className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Image viewer"
        onClose={() => lenis?.start()}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="m-auto max-h-[92svh] w-[min(96vw,64rem)] overflow-hidden rounded-card border border-line bg-ink p-0 text-fg backdrop:bg-black/80"
      >
        {current ? (
          <div className="relative">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="(min-width: 1024px) 1024px, 96vw"
              className="h-auto max-h-[80svh] w-full object-contain"
            />
            <p className="px-4 py-3 text-center text-sm text-muted">{current.alt}</p>

            <form method="dialog">
              <button
                aria-label="Close"
                className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-xl text-white hover:bg-brand hover:text-on-brand"
              >
                &times;
              </button>
            </form>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => step(-1)}
              className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-xl text-white hover:bg-brand hover:text-on-brand"
            >
              &#8249;
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => step(1)}
              className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-xl text-white hover:bg-brand hover:text-on-brand"
            >
              &#8250;
            </button>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
