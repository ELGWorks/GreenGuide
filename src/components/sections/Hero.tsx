import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { cn } from "@/lib/utils";
import { linkAvailable } from "@/lib/sections";
import Image from "next/image";

export function Hero() {
  const { hero } = siteConfig;
  const split = hero.layout === "split";
  const primary = linkAvailable(hero.primaryCta.href);
  const secondary = linkAvailable(hero.secondaryCta.href);

  if (hero.layout === "poster") {
    return (
      <section
        id="home"
        aria-labelledby="hero-title"
        className="on-dark relative isolate -mt-14 flex min-h-svh items-center overflow-hidden pb-12 pt-24 sm:-mt-16 sm:pb-16"
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#06180d]">
          {hero.backdrop ? (
            <Image src={hero.backdrop.src} alt="" fill priority sizes="100vw" className="object-cover" />
          ) : null}
        </div>
        <Container className="grid w-full items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <h1
              id="hero-title"
              className="text-balance break-words text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight text-fg"
            >
              {hero.headline.split(/(green)/i).map((part, i) =>
                part.toLowerCase() === "green" ? (
                  <span key={i} className="text-brand">
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </h1>
            <p className="mt-4 max-w-sm text-pretty text-sm text-muted sm:text-base">{hero.description}</p>
            {primary ? (
              <div className="mt-6">
                <ButtonLink href={hero.primaryCta.href} variant="outline" className="!px-4 !py-2 !text-sm">
                  {hero.primaryCta.label}
                </ButtonLink>
              </div>
            ) : null}
          </div>
          <div className="order-first w-full max-lg:mx-auto max-lg:max-w-[17rem] sm:max-lg:max-w-[24rem] md:max-lg:max-w-[28rem] lg:order-none lg:col-span-5 lg:max-w-[22rem] lg:justify-self-center">
            <HeroVisual />
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="flex min-h-[calc(100svh-3.5rem)] items-center py-12 sm:min-h-[calc(100svh-4rem)] sm:py-16"
    >
      <Container className={cn("grid w-full items-center gap-10", split && "lg:grid-cols-2 lg:gap-16")}>
        <div className={cn("min-w-0", !split && "mx-auto max-w-3xl text-center", split && "max-lg:text-center")}>
          <h1
            id="hero-title"
            className="text-balance break-words text-3xl font-semibold leading-[1.08] tracking-tight xs:text-4xl sm:text-5xl lg:text-6xl"
          >
            {hero.headline}
          </h1>
          <p className={cn("mt-5 text-pretty text-base text-muted sm:mt-6 sm:text-lg", split ? "max-w-xl max-lg:mx-auto" : "mx-auto max-w-xl")}>
            {hero.description}
          </p>
          {primary || secondary ? (
            <div className={cn("mt-8 flex flex-wrap gap-3", "justify-center", split && "lg:justify-start")}>
              {primary ? <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink> : null}
              {secondary ? (
                <ButtonLink href={hero.secondaryCta.href} variant="ghost">
                  {hero.secondaryCta.label}
                </ButtonLink>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Below 1024px (phones and tablets) the visual comes FIRST, then the text. From 1024px: text left, visual right. */}
        {split ? (
          <div className="order-first lg:order-none">
            <HeroVisual />
          </div>
        ) : null}
      </Container>
    </section>
  );
}