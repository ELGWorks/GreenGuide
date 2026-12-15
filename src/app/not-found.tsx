import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { linkAvailable } from "@/lib/sections";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

/** Shown for any URL that does not exist (try /anything-wrong). */
export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden">

      <Container className="flex h-14 items-center sm:h-16">
        <Logo href="/" />
      </Container>

      <div className="flex flex-1 flex-col items-center justify-center px-4 pb-16 text-center">
        <p className="text-7xl font-semibold text-brand sm:text-8xl">404</p>
        <h1 className="mt-2 text-xl font-semibold sm:text-3xl">Page not found</h1>
        <p className="mt-3 max-w-sm text-sm text-muted sm:text-base">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          {linkAvailable("#contact") ? (
            <ButtonLink href="/#contact" variant="ghost">
              Contact us
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </main>
  );
}
