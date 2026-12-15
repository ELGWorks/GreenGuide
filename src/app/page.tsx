import type { ComponentType } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Location } from "@/components/sections/Location";
import { Contact } from "@/components/sections/Contact";
import { Plants } from "@/components/sections/Plants";
import { Terrariums } from "@/components/sections/Terrariums";
import { Seeds } from "@/components/sections/Seeds";
import { Inside } from "@/components/sections/Inside";
import { PrivacyDialog } from "@/components/legal/PrivacyDialog";
import { PrivacyNotice } from "@/components/legal/PrivacyNotice";
import { enabledSections, type SectionKey } from "@/lib/sections";

const components: Record<SectionKey, ComponentType> = {
  plants: Plants,
  terrariums: Terrariums,
  seeds: Seeds,
  inside: Inside,
  services: Services,
  about: About,
  gallery: Gallery,
  testimonials: Testimonials,
  faq: Faq,
  location: Location,
  contact: Contact,
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        {/* Which sections show is decided in src/config/site.ts (sections). Their order is fixed. */}
        {enabledSections.map((key) => {
          const Component = components[key];
          return <Component key={key} />;
        })}
      </main>
      <Footer />
      <PrivacyDialog>
        <PrivacyNotice />
      </PrivacyDialog>
    </>
  );
}