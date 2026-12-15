import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { footerNav } from "@/lib/sections";

export function Footer() {
  const { socials, business, footer, legal } = siteConfig;
  const items = footerNav;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <Container className="grid gap-8 py-10 sm:grid-cols-2 sm:py-14 lg:grid-cols-3">
        <div className="min-w-0">
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted">{siteConfig.tagline}</p>
          <SocialIcons links={socials} className="mt-5" />
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-fg">Quick links</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm text-muted transition-colors hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <address className="min-w-0 not-italic sm:col-span-2 lg:col-span-1">
          <h2 className="text-sm font-semibold text-fg">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li className="break-words">
              {business.address.street}, {business.address.city}, {business.address.region}
            </li>
            <li>
              <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="hover:text-fg">
                {business.phone}
              </a>
            </li>
            <li className="break-all">
              <a href={`mailto:${business.email}`} className="hover:text-fg">
                {business.email}
              </a>
            </li>
          </ul>
        </address>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-muted sm:flex-row sm:text-left">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            {legal.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="underline-offset-4 hover:text-fg hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              {footer.credit.prefix}{" "}
              <a
                href={footer.credit.href}
                target="_blank"
                rel="noopener"
                className="font-semibold text-fg underline-offset-4 hover:text-brand hover:underline"
              >
                {footer.credit.name}
              </a>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
