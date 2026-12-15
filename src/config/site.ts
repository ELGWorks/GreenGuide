/**
 * ONE FILE TO EDIT PER CLIENT.
 * Text, colours, logo, which sections show, socials and SEO all come from here.
 * (Photos go in /public. Everything else on the page is already wired to this file.)
 */
import type { SiteConfig } from "./types";

export type * from "./types";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const siteConfig: SiteConfig = {
  /* ================= Brand ================= */
  name: "GreenGuide",
  shortName: "GreenGuide",
  tagline: "Go the green way.",
  url: siteUrl,
  locale: "en_PH",
  language: "en",
  /** Mobile browser bar colour for each theme (also used by the PWA manifest) */
  themeColor: { light: "#ffffff", dark: "#06180d" },
  /**
   * "system" follows the visitor's device setting. Or force "light" / "dark" as the starting theme.
   * Visitors can always switch with the toggle in the header.
   */
  theme: { default: "dark", storageKey: "theme" },

  /** THE client colour. Change these three values and the whole site follows. */
  brand: {
    light: "#c1ff72",
    dark: "#c1ff72",
    onColor: "#0a1a0f",
    /** "smooth" (very round, default), "soft" or "sharp" */
    corners: "sharp",
  },

  /**
   * Logo. Put the file in /public and set image, e.g. { src: "/logo.svg", width: 160, height: 40 }.
   * With image: null a letter badge in the brand colour is used instead.
   */
  logo: { image: null, showName: true },

  /* ================= SEO ================= */
  seo: {
    title: "GreenGuide | Plants, Terrariums and Seeds",
    titleTemplate: "%s | GreenGuide",
    description:
      "GreenGuide sells houseplants, handmade terrariums and garden seeds, with care guides to help them thrive. Get a quote today.",
    keywords: [
      "plants",
      "terrarium",
      "seeds",
      "houseplants",
      "greenguide",
      "plant shop",
    ],
    twitterHandle: "@greenguide",
  },

  /* ================= Business (also feeds Google's structured data) ================= */
  business: {
    /** schema.org type: LocalBusiness, ProfessionalService, Restaurant, Store, etc. */
    type: "Store",
    phone: "+63 900 000 0000",
    email: "hello@example.com",
    address: {
      street: "123 Sample Street",
      city: "San Fernando",
      region: "Pampanga",
      postalCode: "2000",
      country: "PH",
    },
    /** Shown in the Location section. "schema" is what Google reads; leave it out for closed days. */
    hours: [
      {
        days: "Monday to Saturday",
        time: "9:00 AM to 6:00 PM",
        schema: "Mo-Sa 09:00-18:00",
      },
      { days: "Sunday", time: "Closed" },
    ],
    priceRange: "$$",
  },

  /* ================= Page layout ================= */
  /** true = show, false = hide. Menu and footer links follow automatically. */
  sections: {
    plants: true,
    terrariums: true,
    seeds: true,
    inside: true,
    about: false,
    services: false,
    gallery: false,
    testimonials: true,
    faq: true,
    location: true,
    contact: true,
  },
  /** Which sections get a link in the top bar (the footer shows all). 3 or 4 keeps it clean. */
  header: { links: ["plants", "terrariums", "seeds", "inside"] },
  /** Button in the header and mobile menu. Hides itself if its section is switched off. */
  cta: { label: "Get a quote", href: "#contact" },

  /* ================= Sections ================= */
  hero: {
    navLabel: "Home",
    headline: "Go the green way.",
    description:
      "Houseplants, handmade terrariums and seeds, with the know-how to keep them growing.",
    primaryCta: { label: "Browse plants", href: "#plants" },
    secondaryCta: { label: "Get a quote", href: "#contact" },
    /** "poster": full-bleed foliage backdrop, huge headline bottom-left, header floats over it. "split": text on the left, the client's logo (or a photo) on the right. "centered": text only. */
    layout: "poster",
    /**
     * Optional photo for the right side (landscape 4:3), e.g.
     * { src: "/hero.jpg", alt: "Our shop", width: 1200, height: 900 }
     * Leave null to show the logo (logo.image above) instead.
     */
    image: null,
    /** Background photo for the "poster" layout. Put the file in /public, e.g. { src: "/hero-bg.jpg", alt: "", width: 1920, height: 1080 }. null = plain dark green. */
    backdrop: { src: "/background.webp", alt: "", width: 1920, height: 1080 },
    /** "default" = photo / logo / placeholder. "terrarium" = interactive 3D terrarium (slow spin, leans toward the cursor). */
    visual: "terrarium",
  },

  plants: {
    navLabel: "Plants",
    name: "Plants",
    description: "Healthy, nursery-grown houseplants for every corner.",
    /** MOCK CONTENT. Add `image` to any item to replace its mock illustration with a real photo. */
    items: [
      {
        name: "Monstera",
        note: "Big split leaves. Loves bright, indirect light.",
        price: "₱650",
        image: { src: "/plants/monstera.webp", alt: "Monstera in a terracotta pot", width: 800, height: 1000 },
      },
      {
        name: "Snake plant",
        note: "Nearly unkillable. Water every two weeks.",
        price: "₱380",
        image: { src: "/plants/snake-plant.webp", alt: "Snake plant in a white pot", width: 800, height: 1000 },
      },
      {
        name: "Golden pothos",
        note: "Trailing vines for shelves and hanging pots.",
        price: "₱250",
        image: { src: "/plants/pothos.webp", alt: "Golden pothos with trailing vines", width: 800, height: 1000 },
      },
      {
        name: "Boston fern",
        note: "Feathery fronds that enjoy humidity.",
        price: "₱320",
        image: { src: "/plants/fern.webp", alt: "Boston fern in a pot", width: 800, height: 1000 },
      },
      {
        name: "Echeveria",
        note: "A tidy succulent rosette for sunny sills.",
        price: "₱180",
        image: { src: "/plants/echeveria.webp", alt: "Echeveria succulent rosette", width: 800, height: 1000 },
      },
      {
        name: "Rubber plant",
        note: "Glossy, deep green leaves that grow tall.",
        price: "₱720",
        image: { src: "/plants/rubber-plant.webp", alt: "Rubber plant with glossy leaves", width: 800, height: 1000 },
      },
    ],
  },

  terrariums: {
    navLabel: "Terrariums",
    name: "Terrariums",
    description: "Tiny landscapes, built by hand and sealed in glass.",
    /** MOCK CONTENT. Replace with photos of real builds (1:1 works best). */
    items: [
      {
        name: "Cork jar",
        note: "Moss, fern and a little mushroom.",
        price: "₱1,450",
        image: { src: "/terrariums/cork-jar.webp", alt: "Terrarium in a cork-lidded jar", width: 1000, height: 1000 },
      },
      {
        name: "Glass globe",
        note: "On a wooden stand. Desk-sized.",
        price: "₱1,800",
        image: { src: "/terrariums/globe.webp", alt: "Glass globe terrarium on a wooden stand", width: 1000, height: 1000 },
      },
      {
        name: "Tall cylinder",
        note: "Layered stones with upright greens.",
        price: "₱1,650",
        image: { src: "/terrariums/cylinder.webp", alt: "Tall cylinder terrarium", width: 1000, height: 1000 },
      },
      {
        name: "Open bowl",
        note: "Low and wide. Easy to reach into.",
        price: "₱1,200",
        image: { src: "/terrariums/bowl.webp", alt: "Open bowl terrarium", width: 1000, height: 1000 },
      },
      {
        name: "Hanging orb",
        note: "Hangs from jute cord near a window.",
        price: "₱1,550",
        image: { src: "/terrariums/orb.webp", alt: "Hanging orb terrarium", width: 1000, height: 1000 },
      },
      {
        name: "Apothecary jar",
        note: "A vintage look with a footed base.",
        price: "₱2,100",
        image: { src: "/terrariums/apothecary.webp", alt: "Apothecary jar terrarium", width: 1000, height: 1000 },
      },
    ],
  },

  seeds: {
    navLabel: "Seeds",
    name: "Seeds",
    description: "Packets for the kitchen windowsill and the garden bed.",
    /** MOCK CONTENT. Replace with photos of the real packets (4:5 works best). */
    items: [
      {
        name: "Basil",
        note: "Sweet and fast. Ready in about 4 weeks.",
        price: "₱60",
        image: { src: "/seeds/basil.webp", alt: "Basil seed packet", width: 800, height: 1000 },
      },
      {
        name: "Marigold",
        note: "Bright blooms that keep pests away.",
        price: "₱50",
        image: { src: "/seeds/marigold.webp", alt: "Marigold seed packet", width: 800, height: 1000 },
      },
      {
        name: "Sunflower",
        note: "Tall, cheerful and easy for beginners.",
        price: "₱55",
        image: { src: "/seeds/sunflower.webp", alt: "Sunflower seed packet", width: 800, height: 1000 },
      },
      { name: "Chili", note: "Small pods with real heat.", price: "₱70",
        image: { src: "/seeds/chili.webp", alt: "Chili seed packet", width: 800, height: 1000 }, },
      {
        name: "Lettuce",
        note: "Cut and come again, all season.",
        price: "₱50",
        image: { src: "/seeds/lettuce.webp", alt: "Lettuce seed packet", width: 800, height: 1000 },
      },
      {
        name: "Lavender",
        note: "Fragrant purple spikes. Slow but worth it.",
        price: "₱90",
        image: { src: "/seeds/lavender.webp", alt: "Lavender seed packet", width: 800, height: 1000 },
      },
    ],
  },

  inside: {
    navLabel: "Inside GreenGuide",
    name: "Inside GreenGuide",
    description: "How we grow, build and care for what we sell.",
    /** MOCK CONTENT. Replace with the real story. Later, the guides can become real blog posts (V2). */
    paragraphs: [
      "GreenGuide started with one jar on a desk and a lot of questions. Now we grow, build and ship green things, and we write down what we learn so you do not repeat our mistakes.",
      "Every plant is raised or checked by us before it leaves. Every terrarium is built by hand. Every packet of seeds is one we have sown ourselves first.",
    ],
    guides: [
      {
        tag: "Care",
        title: "Watering without overdoing it",
        summary:
          "Check the soil with a finger, not the calendar. Most houseplants fail from too much water.",
      },
      {
        tag: "Build",
        title: "How to build a closed terrarium",
        summary:
          "Drainage, soil, moss and patience: the five layers we use in every jar, in order.",
      },
      {
        tag: "Grow",
        title: "A seed calendar for the Philippines",
        summary:
          "What to sow in the dry months and what waits for the rains, month by month.",
      },
    ],
  },

  about: {
    navLabel: "About",
    name: "About us",
    description: "A small team with big care for your brand.",
    paragraphs: [
      "We are a local team focused on doing quality work, on time and at a fair price. Every project is built around your goals, your customers and your budget.",
      "Replace this text with the client's story: when they started, what makes them different, and why customers trust them.",
    ],
    /** Landscape 3:2 (e.g. 1200x800) works best, such as a team group photo. */
    image: { src: "/about.jpg", alt: "Our team", width: 1200, height: 800 },
  },

  services: {
    navLabel: "Services",
    name: "What we do",
    description: "Simple, reliable services for your business.",
    items: [
      {
        title: "Custom Design",
        icon: "layout",
        description:
          "Clean, modern looks that match your brand and stand out from competitors.",
      },
      {
        title: "Fast Delivery",
        icon: "rocket",
        description:
          "Clear timelines and quick turnaround so you can start earning sooner.",
      },
      {
        title: "Secure & Reliable",
        icon: "shield",
        description:
          "Built with best practices so your customers and data stay protected.",
      },
      {
        title: "Friendly Support",
        icon: "chat",
        description:
          "Real people who answer quickly and help whenever you need it.",
      },
      {
        title: "Quality Guaranteed",
        icon: "star",
        description: "We refine until you are happy, with revisions included.",
      },
      {
        title: "Growth Ready",
        icon: "spark",
        description:
          "A strong foundation that is easy to expand as your business grows.",
      },
    ],
  },

  gallery: {
    navLabel: "Gallery",
    name: "Our work",
    description: "A few highlights from recent projects.",
    /** Put images in /public/gallery. 1200x900 (4:3) works best. Add as many as you like. */
    items: [
      {
        src: "/gallery/photo-1.jpg",
        alt: "Sample project one",
        width: 1200,
        height: 900,
      },
      {
        src: "/gallery/photo-2.jpg",
        alt: "Sample project two",
        width: 1200,
        height: 900,
      },
      {
        src: "/gallery/photo-3.jpg",
        alt: "Sample project three",
        width: 1200,
        height: 900,
      },
      {
        src: "/gallery/photo-4.jpg",
        alt: "Sample project four",
        width: 1200,
        height: 900,
      },
      {
        src: "/gallery/photo-5.jpg",
        alt: "Sample project five",
        width: 1200,
        height: 900,
      },
      {
        src: "/gallery/photo-6.jpg",
        alt: "Sample project six",
        width: 1200,
        height: 900,
      },
    ],
  },

  /** SAMPLE CONTENT. Replace with real reviews from real customers (with their permission), or switch this section off. */
  testimonials: {
    navLabel: "Reviews",
    name: "What customers say",
    description: "Kind words from the people we have worked with.",
    items: [
      {
        quote:
          "Sample review: replace this with a real comment from a happy customer. Short and specific works best.",
        name: "Customer Name",
        role: "Business owner",
        image: "/reviews/customer-1.jpg",
      },
      {
        quote:
          "Sample review: mention what the customer needed and how things turned out for them.",
        name: "Customer Name",
        role: "Local shop",
        image: "/reviews/customer-2.jpg",
      },
      {
        quote:
          "Sample review: one or two sentences is plenty. Use the customer's own words.",
        name: "Customer Name",
        role: "Restaurant owner",
        image: "/reviews/customer-3.jpg",
      },
    ],
  },

  /** SAMPLE CONTENT. Replace with the questions this client really gets asked. */
  faq: {
    navLabel: "FAQ",
    name: "Common questions",
    description: "Quick answers before you get in touch.",
    items: [
      {
        question: "What services do you offer?",
        answer:
          "Replace this with a short, clear answer. Mention your main services and who they are for.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Send us a message using the contact form or call us. We will reply within one business day with a clear price.",
      },
      {
        question: "How long does a project take?",
        answer:
          "Replace this with the usual turnaround time, and what can make it longer or shorter.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "List the payment options, for example bank transfer, e-wallets or cash, and whether a deposit is needed.",
      },
      {
        question: "Do you offer support after delivery?",
        answer:
          "Replace this with what happens after the job is done: revisions, warranty or follow-up help.",
      },
    ],
  },

  location: {
    navLabel: "Location",
    name: "Visit us",
    description: "Find us and see when we are open.",
    /** Leave empty to show the sample map picture. Or paste a Google Maps embed link (see README). */
    mapEmbedUrl: "",
  },

  contact: {
    navLabel: "Contact",
    name: "Contact",
    description: "Send a message and we will reply within one business day.",
    successMessage:
      "Thank you! Your message has been sent. We will be in touch soon.",
  },

  /* ================= Socials (remove any you do not need) ================= */
  socials: [
    {
      platform: "facebook",
      label: "Facebook",
      href: "https://facebook.com/yourbrand",
    },
    {
      platform: "instagram",
      label: "Instagram",
      href: "https://instagram.com/yourbrand",
    },
    {
      platform: "tiktok",
      label: "TikTok",
      href: "https://tiktok.com/@yourbrand",
    },
    {
      platform: "youtube",
      label: "YouTube",
      href: "https://youtube.com/@yourbrand",
    },
    { platform: "x", label: "X (Twitter)", href: "https://x.com/yourbrand" },
  ],

  /** Credit line in the footer. Remove its use in Footer.tsx if a client does not want it. */
  footer: {
    credit: {
      prefix: "Powered by",
      name: "ELGWorks",
      href: "https://elgworks.vercel.app/",
    },
  },

  /** Links shown in the footer bottom bar */
  legal: [{ label: "Privacy Notice", href: "#privacy" }],

  /* ================= Privacy Notice ================= */
  privacy: {
    lastUpdated: "December 11, 2026",
    /** How long contact-form messages are kept */
    retention:
      "We keep your message and contact details for as long as needed to reply to you and handle your request, and for up to 12 months after our last communication unless the law requires us to keep them longer.",
    /** Update this list to match the services this client's site really uses (email provider, map, analytics...) */
    thirdParties: [{ name: "Vercel", purpose: "Website hosting and delivery" }],
  },
};