"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

/** Only these hosts may be embedded, so a typo in site.ts cannot load a random site. */
const ALLOWED = /^https:\/\/(www\.google\.com\/maps\/embed|www\.openstreetmap\.org\/export\/embed\.html)/;

/**
 * Sample map picture, drawn with plain SVG (no image download, no third party).
 * If `embedUrl` is set in site.ts, a "Show map" button swaps in the real map on tap, so visitors
 * who never open the map never load Google's code.
 */
export function MapEmbed({ embedUrl, title }: { embedUrl: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  const real = ALLOWED.test(embedUrl);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card border border-line bg-surface-2 lg:aspect-auto lg:h-full lg:min-h-80">
      {loaded && real ? (
        <iframe
          src={embedUrl}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <>
          <svg
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            focusable="false"
            className="absolute inset-0 h-full w-full text-line"
          >
            {/* city blocks */}
            <g fill="var(--surface)">
              <rect x="20" y="20" width="110" height="70" rx="6" />
              <rect x="150" y="20" width="90" height="70" rx="6" />
              <rect x="260" y="20" width="120" height="70" rx="6" />
              <rect x="20" y="115" width="110" height="60" rx="6" />
              <rect x="260" y="115" width="120" height="60" rx="6" />
              <rect x="20" y="200" width="110" height="80" rx="6" />
              <rect x="150" y="200" width="90" height="80" rx="6" />
              <rect x="260" y="200" width="120" height="80" rx="6" />
            </g>
            {/* roads */}
            <g stroke="currentColor" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.9">
              <path d="M0 102H400" />
              <path d="M0 188H400" />
              <path d="M140 0V300" />
              <path d="M250 0V300" />
              <path d="M0 250L400 40" strokeWidth="6" opacity="0.6" />
            </g>
            {/* pin */}
            <g transform="translate(195 145)">
              <path
                d="M0 0C-13-17-22-28-22-42a22 22 0 0144 0C22-28 13-17 0 0z"
                fill="var(--brand)"
                stroke="var(--ink)"
                strokeWidth="3"
              />
              <circle cx="0" cy="-42" r="8" fill="var(--on-brand)" />
            </g>
          </svg>

          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-ink/90 to-transparent p-3 pt-10 sm:p-4 sm:pt-12">
            <span className="rounded-pill border border-line bg-surface-2 px-3 py-1 text-xs font-medium text-muted">
              {real ? "Map preview" : "Sample map"}
            </span>
            {real ? (
              <Button onClick={() => setLoaded(true)} className="!py-2">
                Show map
              </Button>
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}
