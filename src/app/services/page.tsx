import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Megaphone, CodeXml, PenTool, Layers } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { CtaSection } from "@/components/CtaSection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Services — Digital Marketing, Website Development & Graphic Design",
  description:
    "Explore Prestige Carry Limited’s services: digital marketing and SEO, website and e-commerce development, and graphic design and branding for growing businesses.",
  path: "/services",
});

const groups = [
  {
    icon: Megaphone,
    title: "Digital Marketing",
    href: "/services/digital-marketing",
    text: "Strategic marketing that helps your business get discovered, build an audience and generate enquiries.",
    items: ["Search Engine Optimization", "Social Media Marketing", "Social Media Management", "Google Ads Management", "Meta Ads Management", "Content Marketing", "Digital Strategy", "Audience Research"],
  },
  {
    icon: CodeXml,
    title: "Website Development",
    href: "/services/website-development",
    text: "Fast, responsive websites and online stores that look premium and convert visitors into customers.",
    items: ["Business Websites", "E-commerce Websites", "Shopify Development", "WordPress Development", "Landing Pages", "Website Redesign", "Speed Optimization", "Maintenance & Support"],
  },
  {
    icon: PenTool,
    title: "Graphic Design",
    href: "/services/graphic-design",
    text: "Visual identities and creative assets that make your brand professional, consistent and memorable.",
    items: ["Logo Design", "Brand Identity", "Social Media Graphics", "Advertising Creatives", "Marketing Materials", "Packaging Design", "Business Cards", "Banner Design"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <PageHero
        eyebrow="Our services"
        breadcrumbs={[{ label: "Services", href: "/services" }]}
        title={
          <>
            Three disciplines. <span className="accent-serif text-gradient">One growth partner.</span>
          </>
        }
        intro="Whether you need to be found, look the part or convert more visitors, our services are designed to work independently or together as one complete digital solution."
      />

      <Section className="pt-0 sm:pt-0" labelledBy="service-groups">
        <h2 id="service-groups" className="sr-only">
          Service categories
        </h2>
        <ul className="space-y-6">
          {groups.map((g, i) => {
            const Icon = g.icon;
            return (
              <Reveal as="li" key={g.title} delay={i * 80}>
                <Link
                  href={g.href}
                  className="card group grid gap-8 overflow-hidden p-8 transition duration-500 hover:border-azure-400/30 sm:p-10 lg:grid-cols-[1fr_1.3fr_auto] lg:items-center lg:gap-14"
                >
                  <div>
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-azure-500 to-iris-500 text-white shadow-glow">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-2xl font-bold sm:text-3xl">{g.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-mist-400">{g.text}</p>
                  </div>
                  <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                    {g.items.map((it) => (
                      <li key={it} className="flex items-center gap-2.5 text-[15px] text-mist-200">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-azure-400" aria-hidden="true" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 text-mist-300 transition-all duration-500 group-hover:rotate-45 group-hover:border-white/30 group-hover:bg-white group-hover:text-ink-950">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    <span className="sr-only">Explore {g.title}</span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      <Section labelledBy="combined-heading">
        <div className="gradient-border relative overflow-hidden rounded-3xl bg-ink-900 p-8 sm:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-iris-500/15 blur-3xl" aria-hidden="true" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[auto_1fr_auto]">
            <Layers className="h-12 w-12 text-champagne" aria-hidden="true" />
            <SectionHeading
              align="left"
              title={<span id="combined-heading">Need more than one service?</span>}
              intro="Combining branding, web and marketing under one team keeps everything consistent and saves you the hassle of coordinating multiple suppliers."
            />
            <ButtonLink href="/contact?service=multiple" size="lg" arrow>
              Request Multiple Services
            </ButtonLink>
          </div>
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
