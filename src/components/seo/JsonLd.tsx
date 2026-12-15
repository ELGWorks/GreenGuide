import { siteConfig } from "@/config/site";

/** Structured data so Google can show rich results (business name, address, hours, socials). */
export function JsonLd() {
  const { business, socials } = siteConfig;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.seo.description,
        inLanguage: siteConfig.language,
      },
      {
        "@type": business.type,
        "@id": `${siteConfig.url}/#business`,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.seo.description,
        image: `${siteConfig.url}/opengraph-image`,
        telephone: business.phone,
        email: business.email,
        priceRange: business.priceRange,
        openingHours: business.hours.flatMap((h) => (h.schema ? [h.schema] : [])),
        address: {
          "@type": "PostalAddress",
          streetAddress: business.address.street,
          addressLocality: business.address.city,
          addressRegion: business.address.region,
          postalCode: business.address.postalCode,
          addressCountry: business.address.country,
        },
        sameAs: socials.map((s) => s.href),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Safe: content is built from our own config, and "<" is escaped.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
