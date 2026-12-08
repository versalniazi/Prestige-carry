import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/ui";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { CtaSection } from "@/components/CtaSection";
import { JsonLd } from "@/components/JsonLd";
import { offerings, projects } from "@/data/portfolio";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio — Our Work",
  description:
    "See the work Prestige Carry Limited delivers across digital marketing, website development and graphic design: e-commerce stores, brand identities, campaigns and more.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const hasProjects = projects.length > 0;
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
        intro="From online stores and brand identities to search and social campaigns, here is the work we deliver for businesses across our three services."
      />

      {hasProjects && (
        <Section className="pt-0 sm:pt-0" labelledBy="projects-heading">
          <SectionHeading
            eyebrow="Recent projects"
            title={<span id="projects-heading">Client work</span>}
            intro="A selection of projects we have completed for our clients."
          />
          <div className="mt-14">
            <PortfolioGrid projects={projects} />
          </div>
        </Section>
      )}

      <Section className={hasProjects ? "" : "pt-0 sm:pt-0"} labelledBy="deliver-heading">
        <SectionHeading
          eyebrow="What we deliver"
          title={<span id="deliver-heading">The work we do for businesses</span>}
          intro="Filter by service to see the kinds of projects we take on and what each one includes."
        />
        <div className="mt-14">
          <PortfolioGrid projects={offerings} />
        </div>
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
