import type { ReactNode } from "react";
import { PageHero } from "./PageHero";
import { ButtonLink, Section, SectionHeading } from "./ui";
import { FeatureGrid, CheckList, type Feature } from "./FeatureGrid";
import { ProcessSteps, type Step } from "./ProcessSteps";
import { FaqAccordion } from "./FaqAccordion";
import { CtaSection } from "./CtaSection";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/seo";
import type { FAQ } from "@/data/faqs";

export type ServicePageProps = {
  name: string;
  path: string;
  slugParam: string;
  eyebrow: string;
  title: ReactNode;
  intro: string;
  visual: ReactNode;
  overview: { heading: ReactNode; body: string[] };
  servicesHeading: ReactNode;
  servicesIntro: string;
  services: Feature[];
  benefitsHeading: ReactNode;
  benefitsIntro: string;
  benefits: { title: string; text: string }[];
  processHeading: ReactNode;
  processIntro: string;
  process: Step[];
  /** Optional extra section (ideal clients, platforms, showcase…). */
  extra?: ReactNode;
  faqs: FAQ[];
  cta: { title: ReactNode; text: string; label: string };
};

export function ServicePageTemplate(p: ServicePageProps) {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(p.name, p.intro, p.path, p.services.map((s) => s.title)),
          faqSchema(p.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: p.name, path: p.path },
          ]),
        ]}
      />
      <PageHero
        eyebrow={p.eyebrow}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: p.name, href: p.path },
        ]}
        title={p.title}
        intro={p.intro}
        aside={p.visual}
      >
        <div className="flex flex-col gap-4 sm:flex-row">
          <ButtonLink href={`/contact?service=${p.slugParam}`} size="lg" arrow>
            Request a Quote
          </ButtonLink>
          <ButtonLink href="#services-list" size="lg" variant="secondary">
            View Services
          </ButtonLink>
        </div>
      </PageHero>

      {/* Introduction */}
      <Section className="pt-0 sm:pt-0" labelledBy="overview-heading">
        <div className="grid gap-10 border-t border-white/[0.06] pt-16 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20">
          <h2 id="overview-heading" className="text-balance text-3xl font-bold leading-tight sm:text-4xl">
            {p.overview.heading}
          </h2>
          <div className="space-y-5 text-[17px] leading-relaxed text-mist-300">
            {p.overview.body.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section id="services-list" labelledBy="services-list-heading" className="scroll-mt-20">
        <SectionHeading
          eyebrow="What’s included"
          title={<span id="services-list-heading">{p.servicesHeading}</span>}
          intro={p.servicesIntro}
        />
        <div className="mt-16">
          <FeatureGrid items={p.services} />
        </div>
      </Section>

      {p.extra}

      {/* Benefits */}
      <Section labelledBy="benefits-heading">
        <div className="card overflow-hidden p-8 sm:p-12 lg:p-16">
          <div className="relative grid gap-14 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
            <SectionHeading
              align="left"
              eyebrow="Benefits"
              title={<span id="benefits-heading">{p.benefitsHeading}</span>}
              intro={p.benefitsIntro}
            />
            <CheckList items={p.benefits} />
          </div>
        </div>
      </Section>

      {/* Process */}
      <Section labelledBy="process-heading">
        <SectionHeading
          eyebrow="Our process"
          title={<span id="process-heading">{p.processHeading}</span>}
          intro={p.processIntro}
        />
        <div className="mt-16">
          <ProcessSteps steps={p.process} />
        </div>
      </Section>

      {/* FAQs */}
      <Section labelledBy="faq-heading">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading
              align="left"
              eyebrow="FAQs"
              title={<span id="faq-heading">{p.name} questions</span>}
              intro="Answers to the questions we hear most often. If yours isn’t here, just ask."
            />
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href={`/contact?service=${p.slugParam}`} variant="secondary" arrow>
                Make an enquiry
              </ButtonLink>
              <ButtonLink href="/faqs" variant="ghost">
                All FAQs
              </ButtonLink>
            </div>
          </div>
          <FaqAccordion items={p.faqs} />
        </div>
      </Section>

      <CtaSection title={p.cta.title} text={p.cta.text} primaryLabel={p.cta.label} primaryHref={`/contact?service=${p.slugParam}`} />
    </>
  );
}
