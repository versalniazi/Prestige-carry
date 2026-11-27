import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { CtaSection } from "@/components/CtaSection";
import { JsonLd } from "@/components/JsonLd";
import { projects } from "@/data/portfolio";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio — Our Work",
  description:
    "Explore sample concepts from Prestige Carry Limited across digital marketing, website development and graphic design, showing the style and quality of work we deliver.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }])} />
      <PageHero
        eyebrow="Portfolio"
        breadcrumbs={[{ label: "Portfolio", href: "/portfolio" }]}
        title={
          <>
            Work that shows <span className="accent-serif text-gradient">what’s possible.</span>
          </>
        }
        intro="Browse illustrative sample concepts across our three services. Each one demonstrates the thinking, craft and attention to detail we bring to every project."
      />
      <Section className="pt-0 sm:pt-0" labelledBy="portfolio-heading">
        <h2 id="portfolio-heading" className="sr-only">
          Projects
        </h2>
        <PortfolioGrid projects={projects} />
      </Section>
      <CtaSection
        title={
          <>
            Your project could be <span className="accent-serif text-gradient">next.</span>
          </>
        }
        text="Tell us what you have in mind and we’ll show you how we can bring it to life."
      />
    </>
  );
}
