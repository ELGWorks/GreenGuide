import Image from "next/image";
import { siteConfig } from "@/config/site";
import { TerrariumVisual } from "@/components/webgl/TerrariumVisual";

/**
 * The right-hand side of the hero. In order of priority it shows:
 *   0. hero.visual = "terrarium": the WebGL terrarium (lazy-loaded, client only), else
 *   1. hero.image from site.ts (a photo), else
 *   2. the client's logo (logo.image), shown large, else
 *   3. a neutral placeholder with the letter badge.
 *
 * WebGL / 3D LOGO: build it as a client component (e.g. react-three-fiber) and load it here with
 * next/dynamic({ ssr: false }) in place of the block below, so it never slows the first paint.
 */
export function HeroVisual() {
  const { hero } = siteConfig;
  const fallback = <StaticVisual />;
  if (hero.visual === "terrarium") {
    return <TerrariumVisual fallback={fallback} label="Interactive 3D terrarium." />;
  }
  return fallback;
}

function StaticVisual() {
  const { hero, logo, name } = siteConfig;

  if (hero.image) {
    return (
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        width={hero.image.width}
        height={hero.image.height}
        priority
        sizes="(min-width: 1024px) 560px, 448px"
        className="mx-auto aspect-[4/3] h-auto w-full max-w-md rounded-card border border-line object-cover lg:max-w-none"
      />
    );
  }

  return (
    <div className="relative mx-auto flex aspect-[16/10] w-full max-w-sm items-center justify-center overflow-hidden rounded-card border border-line bg-gradient-to-br from-brand/15 via-surface-2 to-surface-2 sm:aspect-[4/3] sm:max-w-md lg:max-w-none">
      {logo.image ? (
        <Image
          src={logo.image.src}
          alt={name}
          width={logo.image.width}
          height={logo.image.height}
          priority
          sizes="(min-width: 768px) 360px, 70vw"
          className="h-auto max-h-[55%] w-auto max-w-[60%] object-contain"
        />
      ) : (
        <div aria-hidden="true" className="flex flex-col items-center gap-3 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-pill bg-brand text-4xl font-semibold text-on-brand sm:h-24 sm:w-24 sm:text-5xl">
            {name.trim().charAt(0).toUpperCase()}
          </span>
          <span className="text-xs text-muted sm:text-sm">Client logo or 3D visual goes here</span>
        </div>
      )}
    </div>
  );
}