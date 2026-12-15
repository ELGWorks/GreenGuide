import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { headerNav, linkAvailable } from "@/lib/sections";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const { cta } = siteConfig;
  const items = headerNav;
  const showCta = linkAvailable(cta.href);

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-ink/80 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:rounded-field focus:bg-fg focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Container className="relative flex h-14 items-center justify-between gap-2 sm:h-16">
        <Logo />

        <nav aria-label="Primary" className="ml-auto mr-4 hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-pill px-3 py-2 text-sm font-medium text-soft transition-colors hover:bg-fg/5 hover:text-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {showCta ? (
            <div className="hidden lg:block">
              <ButtonLink href={cta.href} className="!py-2">
                {cta.label}
              </ButtonLink>
            </div>
          ) : null}
          <ThemeToggle />
          <MobileMenu items={items} cta={showCta ? cta : null} />
        </div>
      </Container>
    </header>
  );
}
