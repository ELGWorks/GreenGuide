import Image from "next/image";
import { siteConfig } from "@/config/site";

/** Logo comes from site.ts: an image from /public, or a letter badge in the brand colour. */
export function Logo({ href = "#home" }: { href?: string }) {
  const { name, logo } = siteConfig;
  const showName = !logo.image || logo.showName;

  return (
    <a href={href} className="flex min-w-0 items-center gap-2" aria-label={`${name} home`}>
      {logo.image ? (
        <Image
          src={logo.image.src}
          alt=""
          width={logo.image.width}
          height={logo.image.height}
          priority
          className="h-7 w-auto shrink-0 sm:h-8"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-pill bg-brand text-sm font-bold text-on-brand sm:h-8 sm:w-8 sm:text-base"
        >
          {name.trim().charAt(0).toUpperCase()}
        </span>
      )}
      {showName ? (
        <span className="truncate text-base font-semibold tracking-tight max-xs:sr-only sm:text-lg">
          {name}
        </span>
      ) : null}
    </a>
  );
}
