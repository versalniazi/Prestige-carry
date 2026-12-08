import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Megaphone,
  CodeXml,
  PenTool,
  Compass,
  Layers,
  MessagesSquare,
  Gauge,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";
import { ButtonLink, Eyebrow, Section, SectionHeading } from "@/components/ui";
import { HeroVisual } from "@/components/visuals";
import { Reveal } from "@/components/Reveal";
import { FeatureGrid, CheckList } from "@/components/FeatureGrid";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ProjectCard } from "@/components/PortfolioGrid";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaSection } from "@/components/CtaSection";
import { JsonLd } from "@/components/JsonLd";
import { generalFaqs } from "@/data/faqs";
import { offerings, projects } from "@/data/portfolio";
import { faqSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Prestige Carry Limited | Digital Marketing Agency, Website Development & Graphic Design",
  description:
    "Prestige Carry Limited is a digital services agency providing digital marketing, SEO, website development, e-commerce and graphic design for businesses, startups and brands.",
  path: "/",
  absoluteTitle: true,
});

const services = [
  {
    icon: Megaphone,
    title: "Digital Marketing",
    href: "/services/digital-marketing",
    text: "Get found by the right people. SEO, social media, paid advertising and content — guided by a clear strategy and honest reporting.",
    tags: ["SEO", "Social Media", "Google Ads", "Meta Ads", "Content"],
  },
  {
    icon: CodeXml,
    title: "Website Development",
    href: "/services/website-development",
    text: "Fast, responsive, beautifully crafted websites — from business sites and landing pages to Shopify and WordPress e-commerce stores.",
    tags: ["Business Sites", "E-commerce", "Shopify", "WordPress", "Redesigns"],
  },
  {
    icon: PenTool,
    title: "Graphic Design",
    href: "/services/graphic-design",
    text: "Visual identities that make people remember you. Logos, brand systems, social graphics, ad creatives, packaging and print.",
    tags: ["Logos", "Brand Identity", "Social Graphics", "Packaging", "Print"],
  },
];

const reasons = [
  {
    icon: Layers,
    title: "Three disciplines, one team",
    text: "Marketing, web development and design under one roof means your brand looks, sounds and performs consistently everywhere.",
  },
  {
    icon: Compass,
    title: "Strategy before execution",
    text: "We start by understanding your business, audience and goals, so every design and campaign decision has a clear purpose.",
  },
  {
    icon: MessagesSquare,
    title: "Clear, honest communication",
    text: "Plain-English updates, realistic timelines and transparent proposals. No jargon, no surprises and no inflated promises.",
  },
  {
    icon: Gauge,
    title: "Built for performance",
    text: "Fast-loading, mobile-first websites and campaigns designed around measurable objectives you can actually track.",
  },
  {
    icon: ShieldCheck,
    title: "Quality in every detail",
    text: "Careful craftsmanship, consistent design systems and thorough testing before anything goes live.",
  },
  {
    icon: HeartHandshake,
    title: "Partnership mindset",
    text: "We work with startups, small businesses and established brands alike — and we care about your long-term growth.",
  },
];

const steps = [
  { title: "Discover", text: "We learn about your business, audience, competitors and goals to understand exactly what success looks like for you." },
  { title: "Strategise", text: "We shape a focused plan and a clear proposal — scope, deliverables, timeline and cost — before any work begins." },
  { title: "Create", text: "We design, build and produce your work, sharing progress along the way and refining it with your feedback." },
  { title: "Launch & Grow", text: "We launch with care, measure what matters and keep improving through ongoing support and optimisation." },
];

const benefits = [
  { title: "A stronger first impression", text: "A polished brand and website help potential customers trust you from the very first visit." },
  { title: "Greater online visibility", text: "Search-friendly websites and targeted marketing make it easier for the right audience to find you." },
  { title: "More enquiries from the right people", text: "Clear messaging and well-placed calls to action turn interested visitors into conversations." },
  { title: "A consistent brand everywhere", text: "One cohesive visual identity across your website, social media, ads and printed materials." },
  { title: "Decisions backed by data", text: "Analytics and reporting show what is working, so your budget goes where it has the most impact." },
  { title: "Time back for your business", text: "Leave the digital side to a dedicated team and focus on running and growing your company." },
];

const capabilities = [
  "Search Engine Optimization",
  "Social Media Marketing",
  "Google Ads",
  "Meta Ads",
  "Shopify Development",
  "WordPress Websites",
  "Landing Pages",
  "Logo Design",
  "Brand Identity",
  "Packaging Design",
  "Content Marketing",
  "Website Redesign",
];

export default function HomePage() {
  // Show real client projects when there are any; otherwise show one example of what we deliver per service.
  const hasProjects = projects.length > 0;
  const source = hasProjects ? projects : offerings;
  const featured = hasProjects
    ? projects.slice(0, 3)
    : (["Website Development", "Graphic Design", "Digital Marketing"] as const)
        .map((c) => source.find((p) => p.category === c))
        .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const homeFaqs = generalFaqs.slice(0, 6);

  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* ---------------- HERO ---------------- */}
      <section className="noise relative overflow-hidden pb-20 pt-32 sm:pt-40 lg:pb-28" aria-labelledby="hero-heading">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="grid-bg absolute inset-0" />
          <div className="absolute -left-40 top-0 h-[520px] w-[520px] animate-drift rounded-full bg-azure-500/20 blur-[110px]" />
          <div className="absolute -right-32 top-40 h-[460px] w-[460px] animate-drift rounded-full bg-iris-500/15 blur-[110px] [animation-delay:-10s]" />
        </div>
        <div className="container relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <div className="animate-fade-up">
              <Eyebrow>Digital Marketing · Web Development · Graphic Design</Eyebrow>
            </div>
            <h1
              id="hero-heading"
              className="mt-7 animate-fade-up text-balance text-[2.6rem] font-extrabold leading-[1.02] tracking-tightest [animation-delay:100ms] sm:text-6xl lg:text-[4.4rem]"
            >
              Digital work that carries your brand <span className="accent-serif text-gradient pr-1">further.</span>
            </h1>
            <p className="mt-7 max-w-xl animate-fade-up text-pretty text-lg leading-relaxed text-mist-300 [animation-delay:200ms]">
              {site.name} helps businesses, startups and brands build a stronger online presence — with strategic
              digital marketing, high-performing websites and distinctive graphic design, delivered by one dedicated
              team.
            </p>
            <div className="mt-10 flex animate-fade-up flex-col gap-4 [animation-delay:300ms] sm:flex-row">
              <ButtonLink href="/contact" size="lg" arrow>
                Get Started
              </ButtonLink>
              <ButtonLink href="/services" size="lg" variant="secondary">
                Explore Our Services
              </ButtonLink>
            </div>
            <ul className="mt-12 flex animate-fade-up flex-wrap gap-x-8 gap-y-3 text-sm text-mist-400 [animation-delay:400ms]">
              {["Strategy-led approach", "Transparent proposals", "Mobile-first by default"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-champagne" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="animate-fade-up [animation-delay:350ms]">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* ---------------- CAPABILITY MARQUEE ---------------- */}
      <div className="relative border-y border-white/[0.06] bg-ink-900/40 py-6" aria-label="Our capabilities">
        <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <ul className="flex shrink-0 animate-marquee items-center gap-10 pr-10 motion-reduce:animate-none">
            {[...capabilities, ...capabilities].map((c, i) => (
              <li
                key={`${c}-${i}`}
                aria-hidden={i >= capabilities.length}
                className="flex items-center gap-10 whitespace-nowrap font-display text-lg font-semibold text-mist-400"
              >
                {c}
                <span className="text-azure-400/60" aria-hidden="true">✦</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ---------------- SERVICES ---------------- */}
      <Section id="services" labelledBy="services-heading">
        <SectionHeading
          eyebrow="What we do"
          title={
            <span id="services-heading">
              Everything your brand needs to <span className="accent-serif text-gradient">grow online</span>
            </span>
          }
          intro="Three core services that work beautifully on their own — and even better together."
        />
        <ul className="mt-16 grid gap-6 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal as="li" key={s.title} delay={i * 100} className="h-full">
                <Link
                  href={s.href}
                  className="card group relative flex h-full flex-col overflow-hidden p-8 transition duration-500 hover:-translate-y-1.5 hover:border-azure-400/30"
                >
                  <div
                    className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br from-azure-500/25 to-iris-500/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-azure-500 to-iris-500 text-white shadow-glow">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-mist-400 transition-all duration-500 group-hover:rotate-45 group-hover:border-white/30 group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl font-bold">{s.title}</h3>
                  <p className="mt-4 flex-1 text-[15px] leading-relaxed text-mist-400">{s.text}</p>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-xs text-mist-300">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span className="sr-only">Learn more about {s.title}</span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      {/* ---------------- WHY CHOOSE US ---------------- */}
      <Section className="bg-gradient-to-b from-transparent via-ink-900/60 to-transparent" labelledBy="why-heading">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="Why Prestige Carry"
              title={
                <span id="why-heading">
                  A partner invested in <span className="accent-serif text-gradient">your success</span>
                </span>
              }
              intro="We combine creative thinking with practical, results-focused execution. Here’s what you can expect when you work with us."
            />
            <div className="mt-10">
              <ButtonLink href="/about" variant="secondary" arrow>
                More about us
              </ButtonLink>
            </div>
          </div>
          <FeatureGrid items={reasons} columns={2} />
        </div>
      </Section>

      {/* ---------------- PROCESS ---------------- */}
      <Section labelledBy="process-heading">
        <SectionHeading
          eyebrow="Our process"
          title={<span id="process-heading">A clear path from idea to impact</span>}
          intro="A simple, collaborative process that keeps you informed and in control at every stage."
        />
        <div className="mt-16">
          <ProcessSteps steps={steps} />
        </div>
      </Section>

      {/* ---------------- FEATURED WORK ---------------- */}
      <Section labelledBy="work-heading">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow={hasProjects ? "Featured work" : "What we deliver"}
            title={<span id="work-heading">A glimpse of what we create</span>}
            intro={
              hasProjects
                ? "A selection of recent projects across our three services."
                : "Online stores, brand identities and campaigns: a look at the kinds of projects we take on for businesses."
            }
          />
          <ButtonLink href="/portfolio" variant="secondary" arrow className="shrink-0">
            View portfolio
          </ButtonLink>
        </div>
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 100} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* ---------------- BENEFITS ---------------- */}
      <Section labelledBy="benefits-heading">
        <div className="card overflow-hidden p-8 sm:p-12 lg:p-16">
          <div
            className="pointer-events-none absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-azure-500/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-14 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
            <SectionHeading
              align="left"
              eyebrow="Business benefits"
              title={
                <span id="benefits-heading">
                  What a stronger digital presence <span className="accent-serif text-gradient">does for you</span>
                </span>
              }
              intro="Good digital work isn’t just about looking good. It’s about making your business easier to find, easier to trust and easier to choose."
            />
            <CheckList items={benefits} />
          </div>
        </div>
      </Section>

      {/* ---------------- FAQ ---------------- */}
      <Section labelledBy="faq-heading">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading
              align="left"
              eyebrow="FAQs"
              title={<span id="faq-heading">Questions, answered</span>}
              intro="Everything you need to know about working with us. Can’t find what you’re looking for?"
            />
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/faqs" variant="secondary" arrow>
                All FAQs
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost">
                Ask us directly
              </ButtonLink>
            </div>
          </div>
          <FaqAccordion items={homeFaqs} />
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
