# SPA Business Website Template

A single-page business website: **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4**, with Lenis smooth scrolling. One page, many sections, light/dark theme, SEO-ready, responsive from desktops down to 200px smart watches.

> **For humans and AI assistants: read this first.**
> 1. **Per-client edits happen in ONE file: `src/config/site.ts`** (text, colours, logo, which sections show, socials, SEO). Photos go in `public/`.
> 2. Do **not** hard-code client text or colours inside components. Add a field to `site.ts` + `src/config/types.ts` and read it with `siteConfig`.
> 3. Colours are semantic tokens (`bg-ink`, `bg-surface-2`, `text-fg`, `text-muted`, `text-brand`, `text-on-brand`, `border-line`, `text-danger`). Never use fixed colours like `text-white`, or dark mode and client branding break. Corners use `rounded-card`, `rounded-field`, `rounded-pill`.
> 4. Pages and sections are Server Components. Only add `"use client"` when you need state or browser APIs.

## Not finished on purpose

- **Contact form email sending is NOT implemented.** Form, validation, consent checkbox, spam trap and rate limit all work, but nothing is delivered. Visitors see "Messaging is temporarily unavailable. Please email us at ..." (HTTP 503). To finish: fill in `deliverMessage()` in `src/lib/contact-delivery.ts` (Resend, Web3Forms, Formspree or SMTP), add the provider to `privacy.thirdParties` in `site.ts`, and test a real submission.
- **Reviews, FAQ, map and sample photos are mock-ups.** Replace with real content or switch the section off. Never publish invented reviews.
- **Section backgrounds are plain.** Per-client graphic or gradient backgrounds are planned: edit `src/components/ui/Section.tsx` and the colour tokens in `src/app/globals.css`.
- **A custom 3D logo** is not built. The hero visual slot is `src/components/sections/HeroVisual.tsx`. A 3D terrarium demo exists (`hero.visual: "terrarium"`); copy `src/components/webgl/` as the pattern for another WebGL visual.

## Quick start

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

Needs Node 20.9+. Always use `npm run ...` (not bare `next`). After replacing images, delete the `.next` folder if old ones keep showing.

## Folder structure

```
📁 spa-template
├📁 public                      Static files served as-is
│├🖼 about.jpg                  About photo (landscape 3:2)
│├📁 gallery                    photo-1..6.jpg gallery images (4:3)
│└📁 reviews                    customer-1..3.jpg sample review photos
├📁 src
│├📁 config                     ★ THE CLIENT FILES
││├📄 site.ts                   ★ ALL client content: name, brand colours, logo, sections on/off, texts, hours, socials, SEO, privacy
││└📄 types.ts                  Describes what each setting in site.ts accepts (editor autocompletes from it)
│├📁 app                        Next.js routes and site-wide files
││├📄 layout.tsx                Font (Poppins), metadata/SEO tags, brand style, theme script, smooth scroll
││├📄 page.tsx                  The one page: Header, Hero, enabled sections in order, Footer, privacy popup
││├📄 globals.css               Colour tokens (light/dark), theme fade, focus ring, FAQ animation, card hover
││├📄 not-found.tsx             404 page
││├📄 sitemap.ts / robots.ts    /sitemap.xml and /robots.txt
││├📄 manifest.ts               Web app manifest
││├📄 icon.tsx / apple-icon.tsx Favicon and home-screen icon, drawn from brand colour + first letter
││├📄 opengraph-image.tsx       Social share image (1200x630), drawn from brand colour + name
││├📁 api/contact
│││└📄 route.ts                 Contact form endpoint: validate, spam trap, rate limit, then deliverMessage()
││└📁 fonts                     Self-hosted Poppins (.woff2)
│├📁 components
││├📁 layout                    Site chrome
│││├📄 Header.tsx               Sticky top bar: logo, header links, CTA button, theme toggle
│││├📄 MobileMenu.tsx           Hamburger menu below 1024px (client)
│││├📄 Footer.tsx              Logo, all section links, contact info, socials, credit, legal links
│││├📄 ThemeToggle.tsx          Light/dark button (client)
│││├📄 ThemeScript.tsx          Inline script that sets the theme before first paint (no flash)
│││├📄 BrandStyle.tsx          Turns brand colours + corners from site.ts into CSS variables
│││└📄 SmoothScroll.tsx        Lenis smooth scroll + menu-link glide (client)
││├📁 sections                  One file per page section; each reads its text from site.ts
│││├📄 Hero.tsx                 Headline, buttons, visual on the right (stacked on tablets/phones)
│││├📄 HeroVisual.tsx          Hero right side: terrarium (if selected), else photo, else client logo, else placeholder
│││└📄 About.tsx · Services.tsx · Gallery.tsx · Testimonials.tsx · Faq.tsx · Location.tsx · Contact.tsx
││├📁 ui                        Small reusable pieces
│││├📄 Section.tsx             Wrapper: full-screen height, heading near the top
│││├📄 SectionHeading.tsx      Centred section name + one description line
│││└📄 Button.tsx · Container.tsx · Logo.tsx · ServiceIcon.tsx · SocialIcons.tsx
││├📁 webgl                     Optional 3D hero visual (three.js, lazy-loaded, no image files)
│││├📄 terrarium-scene.ts       The scene: jar, cork, pebbles, soil, moss, driftwood, ferns, vine
│││├📄 TerrariumCanvas.tsx      Mounts it: follows the cursor, pauses off-screen, respects reduced motion (client)
│││└📄 TerrariumVisual.tsx      Lazy loader used by HeroVisual (client)
││├📁 gallery/GalleryGrid.tsx   Image grid + lightbox popup (client)
││├📁 contact/ContactForm.tsx   The form with validation and consent checkbox (client)
││├📁 location/MapEmbed.tsx     Drawn sample map; optional real map loaded after a tap (client)
││├📁 legal                     Privacy Notice popup (PrivacyDialog.tsx) and its text (PrivacyNotice.tsx)
││└📁 seo/JsonLd.tsx           Structured data for Google (business, address, hours, socials)
│└📁 lib
│ ├📄 sections.ts              Fixed section order, which are enabled, header/footer link lists
│ ├📄 contact-delivery.ts      ★ EMAIL STUB (not implemented)
│ ├📄 validation.ts            Contact form rules, shared by browser and server
│ └📄 utils.ts                 Small helpers (class name joiner)
├📄 next.config.ts              Security headers, image formats, caching
├📄 .env.example                NEXT_PUBLIC_SITE_URL, GOOGLE_SITE_VERIFICATION
├📄 package.json                Scripts and dependencies
└📄 postcss.config.mjs · tsconfig.json · .gitignore    Tooling config (rarely touched)
```

## How the page is built

- `page.tsx` renders `Header`, `Hero`, then every section turned **on** in `site.ts` (`sections`), in the fixed order from `lib/sections.ts`, then `Footer`.
- Order: **Home, About, Services, Gallery, Reviews, FAQ, Location, Contact.**
- Each section's id is its key (`#about`, `#faq`...). Links, header menu, footer menu and buttons are built from the enabled list. Buttons that point to a switched-off section hide themselves.
- Every section is at least one screen tall (minus the sticky header) with its name near the top.
- Header links come from `header.links` in `site.ts` (default About, Services, Gallery) plus the CTA button. The footer lists everything.

## Setting up a new client (about 15 minutes)

1. Copy the template into a new folder or repo.
2. In `site.ts`: set `name`, `tagline`, `brand` (`light`, `dark`, `onColor`, `corners`), `logo`, `seo`, `business` (phone, email, address, hours), `socials`.
3. Switch sections on/off in `sections`, then edit each section's `name` and one-line `description`.
4. Put photos in `public/` and point to them from `site.ts`.
5. Set `privacy.thirdParties` to the services the site really uses, and `privacy.lastUpdated`.
6. Set `NEXT_PUBLIC_SITE_URL` (and optionally `GOOGLE_SITE_VERIFICATION`) in Vercel, deploy, add the domain.
7. Finish the contact form email (see "Not finished on purpose").

## What the main settings do

| Setting in `site.ts` | Effect |
| --- | --- |
| `brand.light` / `brand.dark` / `brand.onColor` | Accent colour in each theme, and the text colour on top of it. Hex only. Very light accents (yellow) fail contrast as text; choose a darker `light` value. |
| `brand.corners` | `"smooth"` (default, pill buttons, round cards), `"soft"` or `"sharp"` |
| `logo` | `{ image: null, showName: true }` draws a letter badge. Or `{ image: { src: "/logo.svg", width, height } }`. The logo also fills the hero's right side. |
| `theme.default` | `"system"`, `"light"` or `"dark"` starting theme |
| `sections` | true/false per section |
| `header.links` | Which sections appear in the top bar (keep 3 to 4) |
| `cta` | Header and mobile-menu button; hides if its target section is off |
| `hero.layout` | `"split"` (text left, visual right) or `"centered"`; `hero.image` optional photo |
| `hero.visual` | `"default"` (photo / logo / placeholder) or `"terrarium"` (interactive WebGL terrarium, slow spin and leans toward the cursor, loads lazily, falls back if WebGL is missing) |
| `business.hours` | Shown in Location and sent to Google (`schema` like `Mo-Sa 09:00-18:00`) |
| `location.mapEmbedUrl` | Optional Google Maps embed link; loads only after "Show map" is tapped |
| `services.items[].icon` | `globe, mail, cart, layout, rocket, shield, chat, star, spark` (optional) |
| `testimonials.items[].image` | Optional square customer photo |

## Other files you may touch

| Need | File |
| --- | --- |
| Real favicon or share image | Delete `icon.tsx` / `opengraph-image.tsx` in `src/app` and add `icon.png` / `opengraph-image.png` |
| Font | `src/app/layout.tsx` (code change) |
| Privacy Notice wording | `src/components/legal/PrivacyNotice.tsx` (written around the Philippine Data Privacy Act, RA 10173; have a lawyer review it once) |
| Footer credit ("Powered by ELGWorks") | `footer.credit` in `site.ts`, shown by `Footer.tsx` |

## Behaviours worth knowing (so nothing gets broken)

- **Theme:** `html.dark` class, set before first paint by `ThemeScript`. Colours are registered CSS properties, so switching fades smoothly. Reduced motion disables the fade.
- **Smooth scroll:** Lenis in `SmoothScroll.tsx`. Menu clicks use a custom click handler (Lenis's built-in `anchors` option misbehaves). The sticky-header offset is `scroll-padding-top` in `globals.css` (3.5rem, 4rem from `sm`) and must equal the header height. Scrollable popups use `data-lenis-prevent`.
- **Privacy Notice** is a native `<dialog id="privacy">` opened by the `#privacy` hash (footer link, consent checkbox, or `/#privacy`). The anchor handler skips dialogs on purpose.
- **Focus ring:** one global rule in `globals.css`; text fields get a single border-based ring (don't add `focus:outline-*` classes on inputs).
- **Cards** that are not clickable use `.card-hover` (lift + brand border), hover devices only, no pointer cursor.
- **FAQ** is native `<details name="faq">`; the slide animation is CSS (`.faq-item` in `globals.css`).
- **Contact API** (`/api/contact`): validates, checks the hidden `website` honeypot, rate-limits in memory (5 per 10 min per IP), then calls `deliverMessage()`.
- **Images** use `next/image`. The browser may cache optimised images for hours, so hard-refresh after swapping files.

## SEO included

Title/description/keywords, canonical URL, Open Graph + Twitter cards (auto share image), `sitemap.xml`, `robots.txt`, manifest, favicon, JSON-LD (WebSite + LocalBusiness with address, phone, hours, socials), one `<h1>`, semantic landmarks, alt text, skip link. After launch: add the site to Google Search Console, submit `/sitemap.xml`, claim a Google Business Profile. No ranking is guaranteed. The FAQ does **not** add FAQ structured data (Google stopped showing FAQ rich results for most sites in 2023).

## Deploying

Vercel: import the Git repo, add the environment variables, deploy. Any Node 20.9+ host works with `npm run build && npm start`. **Hosting note:** Vercel's free Hobby plan is for non-commercial use. A paying client's site belongs on a paid plan or on a host whose free tier allows commercial sites. Decide this before promising "no monthly fee".

## Not verified

Real email delivery, Lighthouse/PageSpeed scores, accessibility audit and colour contrast of every accent choice, and behaviour on real phones, tablets and watches (tested in desktop Chromium at many widths).
