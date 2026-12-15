import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  const { about } = siteConfig;

  return (
    <Section id="about" labelledBy="about-title">
      <Container>
        <SectionHeading id="about-title" name={about.name} description={about.description} />
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0 space-y-4 text-pretty text-sm text-muted sm:text-base lg:text-lg">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <Image
            src={about.image.src}
            alt={about.image.alt}
            width={about.image.width}
            height={about.image.height}
            sizes="(min-width: 1024px) 520px, 100vw"
            className="aspect-[3/2] h-auto w-full rounded-card border border-line object-cover"
          />
        </div>
      </Container>
    </Section>
  );
}
