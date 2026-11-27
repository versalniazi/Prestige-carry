import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaSection } from "@/components/CtaSection";
import { JsonLd } from "@/components/JsonLd";
import { designFaqs, generalFaqs, marketingFaqs, webFaqs } from "@/data/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Prestige Carry Limited’s digital marketing, website development and graphic design services, timelines, quotes and support.",
  path: "/faqs",
});

const groups = [
  { id: "general", title: "General", items: generalFaqs },
  { id: "digital-marketing", title: "Digital Marketing", items: marketingFaqs },
  { id: "website-development", title: "Website Development", items: webFaqs },
  { id: "graphic-design", title: "Graphic Design", items: designFaqs },
];

export default function FaqsPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(groups.flatMap((g) => g.items)),
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: "FAQs", path: "/faqs" }]),
        ]}
      />
      <PageHero
        eyebrow="FAQs"
        breadcrumbs={[{ label: "FAQs", href: "/faqs" }]}
        title={
          <>
            Frequently asked <span className="accent-serif text-gradient">questions.</span>
          </>
        }
        intro="Everything you need to know about our services and how we work. If you can’t find the answer you’re looking for, we’re always happy to help."
      />
      <Section className="pt-0 sm:pt-0">
        <div className="grid gap-12 lg:grid-cols-[240px_1fr] lg:gap-16">
          <nav aria-label="FAQ categories" className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {groups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="block rounded-full border border-white/10 px-4 py-2 text-sm text-mist-300 transition-colors hover:border-white/25 hover:text-white lg:rounded-lg lg:border-transparent lg:px-3"
                  >
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-16">
            {groups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-heading`} className="scroll-mt-28">
                <h2 id={`${g.id}-heading`} className="mb-6 text-2xl font-bold sm:text-3xl">
                  {g.title}
                </h2>
                <FaqAccordion items={g.items} defaultOpen={g.id === "general" ? 0 : null} />
              </section>
            ))}
          </div>
        </div>
      </Section>
      <CtaSection
        title={
          <>
            Still have <span className="accent-serif text-gradient">questions?</span>
          </>
        }
        text="Send us a message and we’ll get back to you with a clear, helpful answer."
        primaryLabel="Contact Us"
      />
    </>
  );
}
