/** Shape of src/config/site.ts. Your editor will autocomplete and warn about mistakes. */

export type SocialPlatform = "facebook" | "instagram" | "tiktok" | "youtube" | "x";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

/** Optional sections, in the order they appear on the page */
export type SectionKey =
  | "plants"
  | "terrariums"
  | "seeds"
  | "inside"
  | "about"
  | "services"
  | "gallery"
  | "testimonials"
  | "faq"
  | "location"
  | "contact";

export interface NavItem {
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  /** Use "#section-id" for a section on this page. Buttons pointing to a switched-off section hide themselves. */
  href: string;
}

export interface ImageRef {
  /** File inside /public, for example "/about.jpg" */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type IconKey =
  | "globe" | "mail" | "cart" | "layout" | "rocket" | "shield" | "chat" | "star" | "spark";

export interface ServiceItem {
  title: string;
  description: string;
  /** Optional icon above the title. Leave out for none. */
  icon?: IconKey;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  /** Job title, business or town. Optional. */
  role?: string;
  /** Optional customer photo, e.g. "/reviews/anna.jpg" (square works best). Without it, the first letter of the name is shown. */
  image?: string;
}

/** One product card in Plants / Terrariums / Seeds */
export interface CatalogItem {
  name: string;
  /** One short line under the name */
  note: string;
  /** Shown as written, e.g. "₱350". Optional. */
  price?: string;
  /** Real photo (4:5 works best). Leave out to show the built-in mock illustration. */
  image?: ImageRef;
  /** Which mock illustration to show (0 to 5). Ignored when image is set. */
  art?: number;
}

/** A card in "Inside" (care guides, stories) */
export interface GuideItem {
  title: string;
  summary: string;
  /** Small label on the card, e.g. "Care" */
  tag: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface HoursItem {
  /** What visitors read, e.g. "Monday to Saturday" */
  days: string;
  /** What visitors read, e.g. "9:00 AM to 6:00 PM" or "Closed" */
  time: string;
  /** schema.org format for Google, e.g. "Mo-Sa 09:00-18:00". Leave out for closed days. */
  schema?: string;
}

/** Fields every section shares */
interface SectionText {
  /** Label in the header and footer menus */
  navLabel: string;
  /** Section heading (the biggest text in the section) */
  name: string;
  /** ONE short line under the heading (about 60 characters or less) */
  description: string;
}

export interface SiteConfig {
  /* ---------- Brand ---------- */
  name: string;
  shortName: string;
  tagline: string;
  url: string;
  locale: string;
  language: string;
  /** Browser UI colour on mobile (address bar) for each theme, also used by the PWA manifest */
  themeColor: { light: string; dark: string };
  theme: { default: "system" | "light" | "dark"; storageKey: string };

  /** The ONE accent colour used for buttons, links, highlights and icons */
  brand: {
    /** Accent in light mode, as a hex colour (#rgb or #rrggbb) */
    light: string;
    /** Accent in dark mode. Usually a slightly lighter version of the light colour. */
    dark: string;
    /** Text colour placed on top of the accent (button labels). White for dark accents, black for light ones. */
    onColor: string;
    /** Roundness of buttons, cards, images and fields: "smooth" (very round), "soft" or "sharp" */
    corners: "smooth" | "soft" | "sharp";
  };

  /** Logo. With no image, a round-cornered letter badge is drawn from the first letter of the name. */
  logo: {
    image: { src: string; width: number; height: number } | null;
    /** Show the business name next to the logo image */
    showName: boolean;
  };

  /* ---------- SEO ---------- */
  seo: {
    title: string;
    titleTemplate: string;
    description: string;
    keywords: string[];
    twitterHandle: string;
  };

  /* ---------- Business (feeds JSON-LD structured data for Google) ---------- */
  business: {
    /** schema.org type: LocalBusiness, ProfessionalService, Restaurant, Store, etc. */
    type: string;
    phone: string;
    email: string;
    address: {
      street: string;
      city: string;
      region: string;
      postalCode: string;
      country: string;
    };
    hours: HoursItem[];
    priceRange: string;
  };

  /* ---------- Page layout ---------- */
  /** Switch sections on or off. The menu and footer links update by themselves. Order is fixed. */
  sections: {
    plants: boolean;
    terrariums: boolean;
    seeds: boolean;
    inside: boolean;
    about: boolean;
    services: boolean;
    gallery: boolean;
    testimonials: boolean;
    faq: boolean;
    location: boolean;
    contact: boolean;
  };
  /** Header: which sections get a link in the top bar. Keep it to 3 or 4; the footer lists every section. */
  header: { links: SectionKey[] };
  /** Button in the header (and mobile menu) */
  cta: CtaLink;

  hero: {
    navLabel: string;
    headline: string;
    description: string;
    primaryCta: CtaLink;
    secondaryCta: CtaLink;
    /** "split" = text left, logo or photo on the right. "centered" = text only. "poster" = full-bleed foliage backdrop, huge headline bottom-left, header floats over it. */
    layout: "split" | "centered" | "poster";
    /** Optional photo for the right side (landscape 4:3). Without it the right side shows the logo from site.ts (logo.image), or a placeholder. */
    image: ImageRef | null;
    /** Full-screen background photo for the "poster" layout, e.g. { src: "/hero-bg.jpg", alt: "", width: 1920, height: 1080 }. Null = plain dark green. */
    backdrop: ImageRef | null;
    /** "terrarium" = the 3D WebGL terrarium on the right (overrides image and logo). "default" = image, logo or placeholder. */
    visual: "default" | "terrarium";
  };

  plants: SectionText & { items: CatalogItem[] };
  terrariums: SectionText & { items: CatalogItem[] };
  seeds: SectionText & { items: CatalogItem[] };
  inside: SectionText & { paragraphs: string[]; guides: GuideItem[] };

  about: SectionText & {
    paragraphs: string[];
    image: ImageRef;
  };

  services: SectionText & { items: ServiceItem[] };

  gallery: SectionText & { items: ImageRef[] };

  testimonials: SectionText & { items: TestimonialItem[] };

  faq: SectionText & { items: FaqItem[] };

  location: SectionText & {
    /** Optional. Paste the "src" of Google Maps > Share > Embed a map. Loads only when a visitor taps "Show map". */
    mapEmbedUrl: string;
  };

  contact: SectionText & { successMessage: string };

  /* ---------- Socials (remove any you do not need) ---------- */
  socials: SocialLink[];

  footer: {
    /** Credit line. Delete the block's use in Footer.tsx if a client does not want it. */
    credit: { prefix: string; name: string; href: string };
  };

  /** Links shown in the footer bottom bar */
  legal: NavItem[];

  privacy: {
    lastUpdated: string;
    retention: string;
    thirdParties: { name: string; purpose: string }[];
  };
}