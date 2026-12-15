import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** The brand's home base: a short story on the left, care guides on the right. */
export function Inside() {
  const { inside } = siteConfig;

  return (
    <Section id="inside" labelledBy="inside-title" className="deco deco-glow">
      <Container>
        <SectionHeading id="inside-title" name={inside.name} description={inside.description} />
        <div className="grid items-start gap-8 lg:grid-cols-5 lg:gap-12">
          <div className="space-y-4 text-pretty text-base text-soft sm:text-lg lg:col-span-2">
            {inside.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <ul className="grid gap-3 sm:gap-4 lg:col-span-3">
            {inside.guides.map((g) => (
              <li key={g.title} className="card-hover rounded-card border border-line bg-surface p-4 sm:p-6">
                <span className="inline-block rounded-pill bg-brand px-2.5 py-0.5 text-xs font-semibold text-on-brand">
                  {g.tag}
                </span>
                <h3 className="mt-3 text-lg font-semibold sm:text-xl">{g.title}</h3>
                <p className="mt-1.5 text-pretty text-sm text-muted sm:text-base">{g.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}