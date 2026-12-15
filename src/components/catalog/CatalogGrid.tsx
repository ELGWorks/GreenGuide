import Image from "next/image";
import type { CatalogItem } from "@/config/types";
import { MockArt, type ArtKind } from "@/components/ui/MockArt";
import { cn } from "@/lib/utils";

/**
 * Product cards for Plants, Terrariums and Seeds. Not clickable (cards use the .card-hover lift only).
 * An item with `image` shows the photo; without it, the built-in mock illustration of that `kind`.
 */
export function CatalogGrid({
  items,
  kind,
  square = false,
}: {
  items: CatalogItem[];
  kind: ArtKind;
  /** Square pictures instead of 4:5 (used for terrariums) */
  square?: boolean;
}) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
      {items.map((item, i) => (
        <li
          key={`${item.name}-${i}`}
          className="card-hover flex flex-col overflow-hidden rounded-card border border-line bg-surface"
        >
          <div className={cn("relative w-full overflow-hidden bg-surface-2", square ? "aspect-square" : "aspect-[4/5]")}>
            {item.image ? (
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                sizes="(min-width: 1024px) 352px, 50vw"
                className="h-full w-full object-cover"
              />
            ) : (
              <MockArt kind={kind} variant={item.art ?? i} label={item.name} className="h-full w-full" />
            )}
          </div>
          <div className="flex flex-1 items-start justify-between gap-2 p-3 sm:p-4">
            <div className="min-w-0">
              <h3 className="break-words text-sm font-semibold sm:text-base">{item.name}</h3>
              <p className="mt-0.5 text-pretty text-xs text-muted sm:text-sm">{item.note}</p>
            </div>
            {item.price ? (
              <span className="shrink-0 rounded-pill bg-brand px-2 py-0.5 text-xs font-semibold text-on-brand sm:text-sm">
                {item.price}
              </span>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}