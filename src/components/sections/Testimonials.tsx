import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const { testimonials } = siteConfig;

  return (
    <Section id="testimonials" labelledBy="testimonials-title">
      <Container>
        <SectionHeading id="testimonials-title" name={testimonials.name} description={testimonials.description} />

        <ul className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.items.map((t, i) => (
            <li key={i} className="min-w-0">
              <figure className="card-hover flex h-full flex-col items-center rounded-card border border-line bg-surface-2 p-6 text-center sm:p-8">
                {t.image ? (
                  <Image
                    src={t.image}
                    alt=""
                    width={128}
                    height={128}
                    sizes="64px"
                    className="h-16 w-16 rounded-full border border-line object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-xl font-semibold text-brand"
                  >
                    {t.name.trim().charAt(0).toUpperCase()}
                  </span>
                )}
                <blockquote className="mt-5 flex-1 text-pretty text-sm text-soft sm:text-base">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold">{t.name}</span>
                  {t.role ? <span className="block text-muted">{t.role}</span> : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
