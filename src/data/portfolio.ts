/**
 * PORTFOLIO DATA
 * ------------------------------------------------------------------
 * `projects`  – REAL completed client work only. Empty until you add some.
 *               When it has entries, a "Recent projects" section appears on the
 *               Portfolio page and the homepage automatically.
 * `offerings` – the types of work we deliver in each service. These describe
 *               our services; they are not presented as client projects.
 *
 * To add a real project, add an object to `projects`. Optionally put an image in
 * /public/portfolio/ and set `image` (e.g. "/portfolio/my-project.jpg"). Without
 * an image, a generated artwork based on `category` and `palette` is shown.
 * Only add work you actually did, with the client's permission.
 */

export type ProjectCategory = "Digital Marketing" | "Website Development" | "Graphic Design";

export type PortfolioItem = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  deliverables: string[];
  palette: [string, string];
  /** Optional client name for real projects (only with permission). */
  client?: string;
  image?: string;
  imageAlt?: string;
};

/** @deprecated alias kept for readability in components */
export type Project = PortfolioItem;

export const projectCategories: ProjectCategory[] = ["Digital Marketing", "Website Development", "Graphic Design"];

/** Real client projects. Add entries here as you complete work. */
export const projects: PortfolioItem[] = [];

export const offerings: PortfolioItem[] = [
  {
    slug: "ecommerce-stores",
    title: "E-commerce Stores",
    category: "Website Development",
    summary: "Online stores that present products beautifully and guide shoppers smoothly from browsing to a mobile-friendly checkout.",
    deliverables: ["Shopify & WooCommerce", "Product page design", "Checkout setup"],
    palette: ["#4F74FF", "#8B5CF6"],
  },
  {
    slug: "brand-identity-systems",
    title: "Brand Identity Systems",
    category: "Graphic Design",
    summary: "Logos, colour palettes and typography brought together into one consistent identity, with guidelines for using it.",
    deliverables: ["Logo suite", "Colour & type system", "Brand guidelines"],
    palette: ["#E9D8B4", "#B7791F"],
  },
  {
    slug: "social-media-campaigns",
    title: "Social Media Campaigns",
    category: "Digital Marketing",
    summary: "Campaigns built on audience research, with a planned content calendar and creative for Facebook and Instagram ads.",
    deliverables: ["Audience research", "Content calendar", "Meta Ads creatives"],
    palette: ["#10B981", "#4F74FF"],
  },
  {
    slug: "business-websites",
    title: "Business & Corporate Websites",
    category: "Website Development",
    summary: "Multi-page websites with clear service pages, trust-building content and simple ways for visitors to get in touch.",
    deliverables: ["Site structure", "WordPress or custom build", "SEO-ready setup"],
    palette: ["#7395FF", "#0EA5E9"],
  },
  {
    slug: "packaging-design",
    title: "Packaging & Labels",
    category: "Graphic Design",
    summary: "Packaging and label systems that stand out on the shelf and match the quality of the product inside.",
    deliverables: ["Packaging design", "Label system", "Print-ready files"],
    palette: ["#F0ABFC", "#8B5CF6"],
  },
  {
    slug: "seo-strategy",
    title: "SEO Strategy & Optimisation",
    category: "Digital Marketing",
    summary: "A plan covering technical health, on-page improvements and content built around what customers search for.",
    deliverables: ["SEO audit", "Keyword strategy", "Content plan"],
    palette: ["#F59E0B", "#EF4444"],
  },
  {
    slug: "landing-pages",
    title: "Landing Pages",
    category: "Website Development",
    summary: "Focused pages for launches and campaigns, with a sharp message, clear calls to action and fast loading.",
    deliverables: ["Page design", "Responsive build", "Speed optimisation"],
    palette: ["#22D3EE", "#8B5CF6"],
  },
  {
    slug: "advertising-creatives",
    title: "Advertising & Social Creatives",
    category: "Graphic Design",
    summary: "Social media graphics, ad creatives and banners sized for each platform and designed to be noticed.",
    deliverables: ["Social graphics", "Ad creatives", "Web banners"],
    palette: ["#FB7185", "#F59E0B"],
  },
  {
    slug: "google-ads-campaigns",
    title: "Google Ads Campaigns",
    category: "Digital Marketing",
    summary: "Search campaigns with a clear structure, tested ad copy and conversion tracking set up from day one.",
    deliverables: ["Campaign structure", "Ad copywriting", "Conversion tracking"],
    palette: ["#4F74FF", "#10B981"],
  },
];
