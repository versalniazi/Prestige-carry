import type { Metadata } from "next";
import { Compass, Eye, Gem, HeartHandshake, Lightbulb, MessagesSquare, Target, UserRound, Mail } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { FeatureGrid } from "@/components/FeatureGrid";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Reveal } from "@/components/Reveal";
import { CtaSection } from "@/components/CtaSection";
import { JsonLd } from "@/components/JsonLd";
import { LogoMark } from "@/components/Logo";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Learn about Prestige Carry Limited — a digital services agency led by owner Muhammad Shoaib, helping businesses grow through digital marketing, website development and graphic design.",
  path: "/about",
});

const values = [
  { icon: Gem, title: "Quality", text: "We take pride in thoughtful, well-crafted work and pay attention to the details others overlook." },
  { icon: MessagesSquare, title: "Honesty", text: "We give straightforward advice, set realistic expectations and never make promises we can’t keep." },
  { icon: Lightbulb, title: "Creativity", text: "We look for fresh, distinctive ideas that help your brand stand out rather than blend in." },
  { icon: Target, title: "Purpose", text: "Every design choice and campaign decision is tied back to your business goals." },
  { icon: HeartHandshake, title: "Partnership", text: "We treat your business like our own and build relationships based on trust and respect." },
  { icon: Compass, title: "Continuous improvement", text: "Digital never stands still. We keep learning, testing and refining to keep your brand ahead." },
];

const approach = [
  { title: "Listen first", text: "Every engagement starts with understanding your business, customers, challenges and ambitions." },
  { title: "Plan clearly", text: "We agree on goals, scope, timelines and costs in writing, so everyone knows what to expect." },
  { title: "Collaborate openly", text: "You’ll see progress regularly and have clear opportunities to give feedback along the way." },
  { title: "Deliver & support", text: "We launch carefully, hand over everything you need and remain available for ongoing support." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <PageHero
        eyebrow="About us"
        breadcrumbs={[{ label: "About", href: "/about" }]}
        title={
          <>
            We help ambitious brands <span className="accent-serif text-gradient">rise online.</span>
          </>
        }
        intro={`${site.name} is a digital services agency providing digital marketing, website development and graphic design to businesses, entrepreneurs, startups and brands that want to grow with confidence.`}
      />

      {/* Who we are / what we do */}
      <Section className="pt-0 sm:pt-0" labelledBy="who-heading">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 id="who-heading" className="text-3xl font-bold sm:text-4xl">
              Who we are
            </h2>
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-mist-300">
              <p>
                We’re a team that believes great digital work should do more than look impressive — it should help a
                business be found, be understood and be chosen. That belief shapes everything we create.
              </p>
              <p>
                We bring strategy, design and technology together so our clients don’t have to coordinate separate
                freelancers or agencies. One team, one shared vision, and one consistent brand across every channel.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="text-3xl font-bold sm:text-4xl">What we do</h2>
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-mist-300">
              <p>
                <strong className="text-white">Digital marketing</strong> that helps the right audience discover you —
                SEO, social media, paid advertising and content.
              </p>
              <p>
                <strong className="text-white">Website development</strong> that turns visitors into customers —
                business websites, e-commerce, Shopify, WordPress and landing pages.
              </p>
              <p>
                <strong className="text-white">Graphic design</strong> that makes your brand memorable — logos, brand
                identities, social graphics, packaging and marketing materials.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Mission & vision */}
      <Section labelledBy="mission-heading" className="pt-0 sm:pt-0">
        <h2 id="mission-heading" className="sr-only">
          Our mission and vision
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              icon: Target,
              label: "Our mission",
              text: "To provide professional, results-focused digital solutions that help businesses improve their online presence, grow their audience, strengthen their branding and build better digital experiences.",
            },
            {
              icon: Eye,
              label: "Our vision",
              text: "To be a trusted digital partner for growing businesses — known for creative excellence, honest guidance and work that makes a genuine difference to the brands we serve.",
            },
          ].map((m, i) => {
            const Icon = m.icon;
            return (
              <Reveal key={m.label} delay={i * 120}>
                <div className="gradient-border relative h-full overflow-hidden rounded-3xl bg-ink-900 p-8 sm:p-12">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-azure-500/15 blur-3xl" aria-hidden="true" />
                  <Icon className="h-8 w-8 text-azure-300" aria-hidden="true" />
                  <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-mist-400">{m.label}</h3>
                  <p className="mt-4 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">{m.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Values */}
      <Section labelledBy="values-heading">
        <SectionHeading
          eyebrow="Our values"
          title={<span id="values-heading">The principles behind our work</span>}
          intro="These values guide how we work, how we communicate and how we measure our own success."
        />
        <div className="mt-16">
          <FeatureGrid items={values} />
        </div>
      </Section>

      {/* Approach */}
      <Section labelledBy="approach-heading">
        <SectionHeading
          eyebrow="Our approach"
          title={<span id="approach-heading">How we work with clients</span>}
          intro="Clear communication and a collaborative process make every project smoother — and the results stronger."
        />
        <div className="mt-16">
          <ProcessSteps steps={approach} />
        </div>
      </Section>

      {/* Owner */}
      <Section labelledBy="owner-heading">
        <Reveal>
          <div className="card grid items-center gap-10 overflow-hidden p-8 sm:p-12 lg:grid-cols-[auto_1fr] lg:gap-16">
            <div className="relative mx-auto flex h-48 w-48 items-center justify-center rounded-[32px] bg-gradient-to-br from-azure-500/30 via-iris-500/20 to-transparent sm:h-56 sm:w-56">
              <div className="absolute inset-3 rounded-[26px] border border-white/10 bg-ink-900/70" />
              <UserRound className="relative h-20 w-20 text-mist-300" aria-hidden="true" />
              <LogoMark className="absolute -bottom-3 -right-3 h-14 w-14" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-azure-300">Owner</p>
              <h2 id="owner-heading" className="mt-3 text-3xl font-bold sm:text-4xl">
                {site.owner}
              </h2>
              <p className="mt-2 text-mist-400">Owner, {site.name}</p>
              <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-mist-300">
                <p>
                  {site.owner} is the owner of {site.name}, leading the company with a clear focus: helping
                  businesses of every size present themselves professionally online and connect with the customers they
                  want to reach.
                </p>
                <p>
                  Under this leadership, the agency brings digital marketing, website development and graphic design
                  together — so clients get a joined-up approach, consistent quality and a single point of contact
                  they can rely on.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink href="/contact" arrow>
                  Work with us
                </ButtonLink>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex h-11 max-w-full items-center gap-2 text-sm font-medium text-mist-300 hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{site.email}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      <CtaSection
        title={
          <>
            Let’s write the next chapter of <span className="accent-serif text-gradient">your brand.</span>
          </>
        }
      />
    </>
  );
}
