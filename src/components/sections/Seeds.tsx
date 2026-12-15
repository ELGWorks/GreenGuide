import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CatalogGrid } from "@/components/catalog/CatalogGrid";

export function Seeds() {
  const { seeds } = siteConfig;

  return (
    <Section id="seeds" labelledBy="seeds-title">
      <Container>
        <SectionHeading id="seeds-title" name={seeds.name} description={seeds.description} />
        <CatalogGrid items={seeds.items} kind="seed" />
      </Container>
    </Section>
  );
}