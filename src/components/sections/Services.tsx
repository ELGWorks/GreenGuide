import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export function Services() {
  const { services } = siteConfig;

  return (
    <Section id="services" labelledBy="services-title">
      <Container>
        <SectionHeading id="services-title" name={services.name} description={services.description} />

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {services.items.map((item) => (
            <li
              key={item.title}
              className="card-hover flex min-w-0 flex-col items-center rounded-card border border-line bg-surface-2 p-6 text-center sm:p-8"
            >
              {item.icon ? (
                <span className="mb-5 text-brand">
                  <ServiceIcon name={item.icon} />
                </span>
              ) : null}
              <h3 className="break-words text-base font-semibold sm:text-lg">{item.title}</h3>
              <p className="mt-2 text-sm text-muted sm:text-base">{item.description}</p>
            </li>
          ))}
        </ul>

      </Container>
    </Section>
  );
}
