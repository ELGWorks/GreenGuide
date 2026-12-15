import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MapEmbed } from "@/components/location/MapEmbed";

export function Location() {
  const { location, business } = siteConfig;
  const { address } = business;
  const full = `${address.street}, ${address.city}, ${address.region} ${address.postalCode}`;
  // Opens Google Maps with the address pre-filled; works on phones (opens the Maps app) and desktop
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(full)}`;
  const tel = business.phone.replace(/\s/g, "");

  return (
    <Section id="location" labelledBy="location-title">
      <Container>
        <SectionHeading id="location-title" name={location.name} description={location.description} />

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="min-w-0 space-y-6">
            <div>
              <h3 className="text-sm text-muted">Address</h3>
              <address className="mt-2 break-words text-base font-medium not-italic sm:text-lg">{full}</address>
              <p className="mt-1 text-sm text-muted">
                <a href={`tel:${tel}`} className="hover:text-fg">
                  {business.phone}
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-sm text-muted">Opening hours</h3>
              <dl className="mt-2 divide-y divide-line rounded-card border border-line bg-surface-2">
                {business.hours.map((h) => (
                  <div
                    key={h.days}
                    className="flex flex-col gap-0.5 px-5 py-3 text-sm xs:flex-row xs:items-center xs:justify-between xs:gap-4 sm:text-base"
                  >
                    <dt className="text-muted">{h.days}</dt>
                    <dd className="font-medium">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <ButtonLink href={directions} target="_blank" rel="noopener noreferrer">
              Get directions
            </ButtonLink>
          </div>

          <MapEmbed embedUrl={location.mapEmbedUrl} title={`Map showing ${siteConfig.name}`} />
        </div>
      </Container>
    </Section>
  );
}
