import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { ContactForm } from "@/components/contact/ContactForm";
import { enabledSections } from "@/lib/sections";

export function Contact() {
  const { contact, business, socials } = siteConfig;
  const tel = business.phone.replace(/\s/g, "");
  // The Location section already shows the address, so only repeat it here when that section is off
  const showAddress = !enabledSections.includes("location");

  return (
    <Section id="contact" labelledBy="contact-title" className="deco deco-glow">
      <Container>
        <SectionHeading
          id="contact-title"
          name={contact.name}
          description={contact.description}
        />

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          <div className="min-w-0 space-y-6 lg:col-span-2">
            <ul className="space-y-4 text-sm sm:text-base">
              <li>
                <span className="block text-sm text-muted">Phone</span>
                <a href={`tel:${tel}`} className="font-medium hover:text-brand">
                  {business.phone}
                </a>
              </li>
              <li className="min-w-0">
                <span className="block text-sm text-muted">Email</span>
                <a href={`mailto:${business.email}`} className="break-all font-medium hover:text-brand">
                  {business.email}
                </a>
              </li>
              {showAddress ? (
                <li>
                  <span className="block text-sm text-muted">Address</span>
                  <span className="font-medium">
                    {business.address.street}, {business.address.city}, {business.address.region}{" "}
                    {business.address.postalCode}
                  </span>
                </li>
              ) : null}
            </ul>
            <div>
              <p className="mb-3 text-sm text-muted">Follow us</p>
              <SocialIcons links={socials} />
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm successMessage={contact.successMessage} />
          </div>
        </div>
      </Container>
    </Section>
  );
}