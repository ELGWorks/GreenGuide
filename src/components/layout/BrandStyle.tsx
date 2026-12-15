import { siteConfig } from "@/config/site";

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
/** Corner roundness presets: cards and images, form fields, and pills (buttons, toggles, badges) */
const RADII = {
  smooth: { card: "1.5rem", field: "1rem", pill: "9999px" },
  soft: { card: "0.875rem", field: "0.625rem", pill: "0.625rem" },
  sharp: { card: "0.25rem", field: "0.25rem", pill: "0.25rem" },
} as const;
const pick = (value: string, fallback: string) => (HEX.test(value) ? value : fallback);

/**
 * Turns brand.light / brand.dark / brand.onColor from site.ts into CSS variables.
 * Rendered on the server inside <head>, so there is no flash and no client JS.
 * A value that is not a hex colour falls back to the default blue instead of breaking the page.
 */
export function BrandStyle() {
  const { brand } = siteConfig;
  const light = pick(brand.light, "#2563eb");
  const dark = pick(brand.dark, "#3b82f6");
  const on = pick(brand.onColor, "#ffffff");
  const r = RADII[brand.corners] ?? RADII.smooth;

  const css =
    `:root{--brand:${light};--on-brand:${on};--r-card:${r.card};--r-field:${r.field};--r-pill:${r.pill}}` +
    `html.dark{--brand:${dark}}` +
    // Hover colour is derived, so clients only ever choose one accent per theme
    `:root,html.dark{--brand-dark:color-mix(in oklab,var(--brand) 82%,black)}`;

  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
