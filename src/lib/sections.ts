import { siteConfig } from "@/config/site";
import type { NavItem, SectionKey } from "@/config/types";

export type { SectionKey };

/**
 * Fixed top-to-bottom order of the optional sections (below the Home hero).
 * Chosen for how visitors decide: who you are, what you offer, proof (work, reviews),
 * answers to doubts (FAQ), then where to find you and how to get in touch.
 * Each section's id matches its key (#services, #faq...).
 */
export const SECTION_ORDER: SectionKey[] = [
  "plants",
  "terrariums",
  "seeds",
  "inside",
  "about",
  "services",
  "gallery",
  "testimonials",
  "faq",
  "location",
  "contact",
];

/** Sections that are switched on in site.ts, in page order */
export const enabledSections: SectionKey[] = SECTION_ORDER.filter((key) => siteConfig.sections[key]);

const toItem = (key: SectionKey): NavItem => ({ label: siteConfig[key].navLabel, href: `#${key}` });

/** Top bar and mobile menu: only the links chosen in site.ts (header.links), in page order */
export const headerNav: NavItem[] = enabledSections
  .filter((key) => siteConfig.header.links.includes(key))
  .map(toItem);

/** Footer: Home plus every enabled section */
export const footerNav: NavItem[] = [
  { label: siteConfig.hero.navLabel, href: "#home" },
  ...enabledSections.map(toItem),
];

/** Whether a "#section" link still points somewhere. Buttons use this to hide themselves. */
export function linkAvailable(href: string): boolean {
  if (!href.startsWith("#")) return true;
  const id = href.slice(1);
  return id === "home" || id === "privacy" || (enabledSections as string[]).includes(id);
}