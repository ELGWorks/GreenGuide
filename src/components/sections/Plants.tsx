import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CatalogGrid } from "@/components/catalog/CatalogGrid";

export function Plants() {
  const { plants } = siteConfig;

  return (
    <Section id="plants" labelledBy="plants-title">
      <Container>
        <SectionHeading id="plants-title" name={plants.name} description={plants.description} />
        <CatalogGrid items={plants.items} kind="plant" />
      </Container>
    </Section>
  );
}