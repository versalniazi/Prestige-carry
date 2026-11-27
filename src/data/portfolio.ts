/**
 * PORTFOLIO DATA
 * ------------------------------------------------------------------
 * The entries below are ILLUSTRATIVE SAMPLE CONCEPTS created to show how
 * work will be presented. They are NOT real clients or completed projects.
 *
 * To add a real project:
 *   1. Add an object to `projects` with `isSample: false`.
 *   2. Optionally add an image to /public/portfolio/ and set `image`
 *      (e.g. "/portfolio/my-project.jpg"). Without an image, a generated
 *      artwork based on `category` and `palette` is shown.
 *   3. Remove sample entries when you no longer need them.
 */

export type ProjectCategory = "Digital Marketing" | "Website Development" | "Graphic Design";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  deliverables: string[];
  palette: [string, string];
  isSample: boolean;
  image?: string;
  imageAlt?: string;
};

export const projectCategories: ProjectCategory[] = ["Digital Marketing", "Website Development", "Graphic Design"];

export const projects: Project[] = [
  {
    slug: "boutique-store-concept",
    title: "Boutique E-commerce Store",
    category: "Website Development",
    summary:
      "A concept online store for a fashion boutique, focused on elegant product presentation, effortless navigation and a smooth mobile checkout.",
    deliverables: ["Shopify store design", "Product page layouts", "Mobile-first checkout flow"],
    palette: ["#4F74FF", "#8B5CF6"],
    isSample: true,
  },
  {
    slug: "cafe-brand-identity-concept",
    title: "Artisan Café Brand Identity",
    category: "Graphic Design",
    summary:
      "A demonstration brand identity for an independent café — warm, crafted and memorable across signage, cups and social media.",
    deliverables: ["Logo suite", "Colour & type system", "Packaging mock-ups"],
    palette: ["#E9D8B4", "#B7791F"],
    isSample: true,
  },
  {
    slug: "fitness-social-campaign-concept",
    title: "Fitness Studio Social Campaign",
    category: "Digital Marketing",
    summary:
      "A sample launch campaign plan for a fitness studio, combining audience research, a content calendar and Meta Ads creative directions.",
    deliverables: ["Audience research", "Content calendar", "Meta Ads creatives"],
    palette: ["#10B981", "#4F74FF"],
    isSample: true,
  },
  {
    slug: "consultancy-website-concept",
    title: "Professional Consultancy Website",
    category: "Website Development",
    summary:
      "An illustrative corporate website concept for a consultancy — clear service architecture, trust-led messaging and lead-generating contact paths.",
    deliverables: ["Information architecture", "WordPress build concept", "SEO-ready structure"],
    palette: ["#7395FF", "#0EA5E9"],
    isSample: true,
  },
  {
    slug: "skincare-packaging-concept",
    title: "Skincare Packaging Line",
    category: "Graphic Design",
    summary:
      "A demo packaging system for a minimalist skincare range, balancing shelf impact with a calm, premium visual language.",
    deliverables: ["Packaging design", "Label system", "Product photography direction"],
    palette: ["#F0ABFC", "#8B5CF6"],
    isSample: true,
  },
  {
    slug: "local-service-seo-concept",
    title: "Local Service SEO Strategy",
    category: "Digital Marketing",
    summary:
      "A sample SEO roadmap for a service-based business, covering technical health, on-page optimisation and a content plan built around customer questions.",
    deliverables: ["SEO audit framework", "Keyword strategy", "Content roadmap"],
    palette: ["#F59E0B", "#EF4444"],
    isSample: true,
  },
  {
    slug: "saas-landing-page-concept",
    title: "SaaS Product Landing Page",
    category: "Website Development",
    summary:
      "A conversion-focused landing page concept for a software product, with a sharp value proposition, feature storytelling and clear calls to action.",
    deliverables: ["Landing page design", "Responsive build", "Speed optimisation"],
    palette: ["#22D3EE", "#8B5CF6"],
    isSample: true,
  },
  {
    slug: "restaurant-ad-creatives-concept",
    title: "Restaurant Advertising Creatives",
    category: "Graphic Design",
    summary:
      "A set of sample advertising creatives and social media graphics for a restaurant’s seasonal menu promotion.",
    deliverables: ["Social media graphics", "Ad creatives", "Promotional banners"],
    palette: ["#FB7185", "#F59E0B"],
    isSample: true,
  },
  {
    slug: "startup-google-ads-concept",
    title: "Startup Google Ads Launch",
    category: "Digital Marketing",
    summary:
      "An illustrative Google Ads campaign structure for a new startup — search campaigns, ad copy variations and a measurement plan.",
    deliverables: ["Campaign structure", "Ad copywriting", "Conversion tracking plan"],
    palette: ["#4F74FF", "#10B981"],
    isSample: true,
  },
];
