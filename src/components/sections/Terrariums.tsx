import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CatalogGrid } from "@/components/catalog/CatalogGrid";

export function Terrariums() {
  const { terrariums } = siteConfig;

  return (
    <Section id="terrariums" labelledBy="terrariums-title" className="deco deco-dots">
      <Container>
        <SectionHeading id="terrariums-title" name={terrariums.name} description={terrariums.description} />
        <CatalogGrid items={terrariums.items} kind="terrarium" square />
      </Container>
    </Section>
  );
}