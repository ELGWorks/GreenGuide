import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export function Gallery() {
  const { gallery } = siteConfig;

  return (
    <Section id="gallery" labelledBy="gallery-title">
      <Container>
        <SectionHeading
          id="gallery-title"
          name={gallery.name}
          description={gallery.description}
        />
        <GalleryGrid items={gallery.items} />
      </Container>
    </Section>
  );
}
