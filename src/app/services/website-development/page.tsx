import type { Metadata } from "next";
import {
  Building2,
  ShoppingCart,
  ShoppingBag,
  LayoutTemplate,
  Layout,
  Palette,
  RefreshCw,
  MonitorSmartphone,
  Gauge,
  Wrench,
} from "lucide-react";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import { DevVisual, BrowserFrame } from "@/components/visuals";
import { Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { webFaqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Website Development Services — Business, E-commerce, Shopify & WordPress",
  description:
    "Website development services from Prestige Carry Limited: business websites, e-commerce, Shopify and WordPress development, landing pages, redesigns, speed optimisation and maintenance.",
  path: "/services/website-development",
});

const services = [
  { icon: Building2, title: "Business Website Development", text: "Professional, multi-page websites that clearly explain what you do, build credibility and make it easy for customers to get in touch." },
  { icon: ShoppingCart, title: "E-commerce Website Development", text: "Online stores designed to showcase products beautifully and guide shoppers smoothly from browsing to checkout." },
  { icon: ShoppingBag, title: "Shopify Website Development", text: "Shopify store setup, theme customisation, product structure and app configuration for a reliable, scalable store." },
  { icon: LayoutTemplate, title: "WordPress Website Development", text: "Flexible WordPress websites with easy content management — ideal for content-rich business sites and blogs." },
  { icon: Layout, title: "Landing Page Development", text: "Focused, conversion-oriented landing pages for campaigns, product launches and lead generation." },
  { icon: Palette, title: "Custom Website Design", text: "Bespoke designs built around your brand, audience and goals — no generic, one-size-fits-all templates." },
  { icon: RefreshCw, title: "Website Redesign", text: "Modernise an outdated website with improved design, structure, messaging and performance — while keeping what works." },
  { icon: MonitorSmartphone, title: "Responsive Web Development", text: "Websites that look and work beautifully on every screen size, from small phones to large desktop displays." },
  { icon: Gauge, title: "Website Speed Optimization", text: "Image optimisation, code improvements and performance tuning to help your pages load quickly and feel responsive." },
  { icon: Wrench, title: "Website Maintenance & Support", text: "Ongoing updates, security maintenance, content changes and technical help to keep your website healthy." },
];

const benefits = [
  { title: "Credibility from the first click", text: "A modern, professional website signals that your business is trustworthy and established." },
  { title: "Open for business 24/7", text: "Your website works around the clock — answering questions, showcasing services and taking enquiries or orders." },
  { title: "Better mobile experiences", text: "Responsive design ensures visitors on phones and tablets get a smooth, frustration-free experience." },
  { title: "Search-friendly foundations", text: "Clean structure, fast loading and proper metadata give your site a strong starting point for SEO." },
  { title: "Clear paths to conversion", text: "Thoughtful layouts and calls to action guide visitors toward enquiring, booking or buying." },
  { title: "Room to grow", text: "We build on scalable platforms so your website can evolve as your business does." },
];

const process = [
  { title: "Discovery & planning", text: "We clarify your goals, audience, features and content, then map out the site structure and timeline." },
  { title: "Design", text: "We create the visual design and user experience, sharing it for your feedback before development begins." },
  { title: "Development & testing", text: "We build the site, then test across devices and browsers for responsiveness, speed and functionality." },
  { title: "Launch & support", text: "We launch carefully, help you manage your site and offer ongoing maintenance and support." },
];

const platforms = [
  { name: "Shopify", note: "Managed e-commerce" },
  { name: "WordPress", note: "Flexible CMS" },
  { name: "WooCommerce", note: "WordPress stores" },
  { name: "React & Next.js", note: "Custom web apps" },
  { name: "HTML, CSS & JavaScript", note: "Hand-crafted builds" },
  { name: "Tailwind CSS", note: "Modern styling" },
];

function PlatformsSection() {
  return (
    <Section labelledBy="platforms-heading">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Technologies & platforms"
            title={<span id="platforms-heading">The right tools for your project</span>}
            intro="We choose technology based on your goals, budget and how you’ll manage the site day to day — not on habit. Here are some of the platforms and technologies we work with."
          />
          <ul className="mt-10 grid grid-cols-2 gap-3">
            {platforms.map((pl, i) => (
              <Reveal as="li" key={pl.name} delay={i * 60}>
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-azure-400/30">
                  <p className="text-[15px] font-semibold text-white">{pl.name}</p>
                  <p className="mt-0.5 text-xs text-mist-500">{pl.note}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={150}>
          <div className="relative" aria-hidden="true">
            <div className="absolute inset-10 rounded-full bg-azure-500/20 blur-[80px]" />
            <BrowserFrame url="yourbusiness.com" className="relative">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="h-3 w-20 rounded-full bg-white/70" />
                  <div className="h-7 w-24 rounded-full bg-gradient-to-r from-azure-500 to-iris-500" />
                </div>
                <div className="mt-10 max-w-[70%] space-y-3">
                  <div className="h-5 w-full rounded-full bg-white/80" />
                  <div className="h-5 w-3/4 rounded-full bg-white/50" />
                  <div className="h-2.5 w-full rounded-full bg-white/10" />
                  <div className="h-2.5 w-5/6 rounded-full bg-white/10" />
                </div>
                <div className="mt-10 grid grid-cols-3 gap-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                      <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-azure-500/30 to-iris-500/10" />
                      <div className="mt-3 h-2 w-3/4 rounded-full bg-white/20" />
                      <div className="mt-2 h-2 w-1/2 rounded-full bg-white/10" />
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid grid-cols-4 gap-3 border-t border-white/[0.06] pt-5">
                  {["Fast", "Responsive", "Accessible", "SEO-ready"].map((t) => (
                    <div key={t} className="text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-mist-400">
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </BrowserFrame>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export default function WebsiteDevelopmentPage() {
  return (
    <ServicePageTemplate
      name="Website Development"
      path="/services/website-development"
      slugParam="website-development"
      eyebrow="Website Development Services"
      title={
        <>
          Websites designed to impress — <span className="accent-serif text-gradient">and built to perform.</span>
        </>
      }
      intro="We design and develop fast, responsive, search-friendly websites — from business websites and landing pages to Shopify and WordPress e-commerce stores — that turn visitors into customers."
      visual={<DevVisual />}
      overview={{
        heading: "Your website is your hardest-working team member",
        body: [
          "For many customers, your website is the first real interaction they have with your business. In a few seconds it needs to communicate who you are, why you’re trustworthy and what to do next.",
          "We combine thoughtful design, clear messaging and clean, modern development to create websites that feel premium, load quickly and work flawlessly on every device.",
          "Whether you need a brand-new site, an online store or a redesign of an existing website, we’ll recommend the right platform and approach for your goals — and support you long after launch.",
        ],
      }}
      servicesHeading="Our website development services"
      servicesIntro="Everything from a single high-converting landing page to a complete e-commerce platform."
      services={services}
      extra={<PlatformsSection />}
      benefitsHeading={
        <>
          The value of a <span className="accent-serif text-gradient">professional website</span>
        </>
      }
      benefitsIntro="A well-built website is one of the most valuable investments a modern business can make."
      benefits={benefits}
      processHeading="Our development workflow"
      processIntro="A proven, collaborative workflow that keeps projects on track and stress-free."
      process={process}
      faqs={webFaqs}
      cta={{
        title: (
          <>
            Let’s build a website <span className="accent-serif text-gradient">you’re proud of.</span>
          </>
        ),
        text: "Share your ideas, goals and timeline — we’ll come back with recommendations and a clear proposal for your new website.",
        label: "Start Your Website",
      }}
    />
  );
}
