/**
 * Central site configuration. Update company details here and they will
 * propagate across the header, footer, metadata, schema markup and pages.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return process.env.NODE_ENV === "production" ? "https://www.prestigecarry.xyz" : "http://localhost:3000";
}

export const site = {
  name: "Prestige Carry Limited",
  shortName: "Prestige Carry",
  owner: "Muhammad Shoaib",
  email: "Prestigecarrylimited1@gmail.com",
  url: resolveSiteUrl(),
  domain: "prestigecarry.xyz",
  tagline: "Digital marketing, website development & graphic design.",
  description:
    "Prestige Carry Limited is a digital services agency offering digital marketing, website development and graphic design for businesses, startups, entrepreneurs and brands.",
} as const;

/**
 * OFFICIAL COMPANY DETAILS
 * Fill these in with your real, registered details. Each one appears in the
 * footer, contact page, legal pages and schema markup as soon as it is set.
 * Leave a value empty ("") to hide it. Never enter details that aren't real.
 */
export const company: {
  /** e.g. "+44 20 1234 5678" */
  phone: string;
  /** Registered business address, one line per array item. */
  address: string[];
  /** Company registration number, e.g. "12345678". */
  registrationNumber: string;
  /** Where the company is registered, e.g. "England and Wales". Used for governing law. */
  registeredIn: string;
} = {
  phone: "",
  address: [],
  registrationNumber: "",
  registeredIn: "",
};

export type NavLink = { label: string; href: string; description?: string };

export const serviceLinks: NavLink[] = [
  {
    label: "Digital Marketing",
    href: "/services/digital-marketing",
    description: "SEO, social media, paid ads and strategy.",
  },
  {
    label: "Website Development",
    href: "/services/website-development",
    description: "Business, e-commerce and custom websites.",
  },
  {
    label: "Graphic Design",
    href: "/services/graphic-design",
    description: "Logos, brand identity and marketing creatives.",
  },
];

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Refund & Cancellation Policy", href: "/refund-policy" },
];

export function absoluteUrl(path = "/"): string {
  return `${site.url}${path === "/" ? "" : path}`;
}
