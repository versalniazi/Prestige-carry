import type { Metadata } from "next";
import {
  PenTool,
  Gem,
  Image as ImageIcon,
  Megaphone,
  FileText,
  Package,
  CreditCard,
  Flag,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import { DesignVisual } from "@/components/visuals";
import { Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { LogoMark } from "@/components/Logo";
import { designFaqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Graphic Design Services — Logo, Branding & Marketing Design",
  description:
    "Graphic design services from Prestige Carry Limited: logo design, brand identity, social media graphics, advertising creatives, packaging, business cards, banners and marketing materials.",
  path: "/services/graphic-design",
});

const services = [
  { icon: PenTool, title: "Logo Design", text: "Distinctive, versatile logos that capture your brand’s personality and work at every size, from favicon to billboard." },
  { icon: Gem, title: "Brand Identity Design", text: "Complete visual identities — logo suites, colour palettes, typography and brand guidelines — for a consistent presence." },
  { icon: ImageIcon, title: "Social Media Graphics", text: "Scroll-stopping post templates, stories, covers and carousels designed for each platform’s format." },
  { icon: Megaphone, title: "Advertising Creatives", text: "Eye-catching visuals for digital and print advertising, designed to communicate your offer at a glance." },
  { icon: FileText, title: "Marketing Materials", text: "Brochures, flyers, presentations, catalogues and other collateral that tell your story professionally." },
  { icon: Package, title: "Packaging Design", text: "Packaging and labels that stand out on the shelf or doorstep and reflect the quality of your product." },
  { icon: CreditCard, title: "Business Cards", text: "Memorable business cards that make a confident first impression in every meeting." },
  { icon: Flag, title: "Banner Design", text: "Website banners, display ads, event banners and signage designed for clarity and impact." },
  { icon: Sparkles, title: "Promotional Graphics", text: "Visuals for launches, sales, seasonal campaigns and events — designed to drive attention and action." },
  { icon: WandSparkles, title: "Creative Visual Design", text: "Bespoke illustrations, visual concepts and creative assets for anything your brand needs to express." },
];

const benefits = [
  { title: "Instant credibility", text: "Professional design signals quality and helps customers trust your business before they’ve read a word." },
  { title: "Memorable brand recognition", text: "A distinctive, consistent identity makes your business easier to recognise and remember." },
  { title: "Clearer communication", text: "Good design organises information so your message is understood quickly and easily." },
  { title: "Stand out from competitors", text: "Thoughtful visuals help you differentiate in crowded markets and feeds." },
  { title: "Consistency across channels", text: "Unified visuals across your website, social media, ads and print strengthen your brand at every touchpoint." },
  { title: "Better-performing marketing", text: "Strong creative can make your campaigns and content more engaging and effective." },
];

const process = [
  { title: "Brief & research", text: "We learn about your brand, audience, competitors and preferences to define a clear creative direction." },
  { title: "Concepts", text: "We develop initial design concepts that explore different ways to bring your brand to life." },
  { title: "Refine", text: "We refine your chosen direction through agreed rounds of feedback until it’s just right." },
  { title: "Deliver", text: "We prepare and deliver final files in all the formats you need for digital and print use." },
];

function DesignShowcase() {
  return (
    <Section labelledBy="showcase-heading">
      <SectionHeading
        eyebrow="Design showcase"
        title={<span id="showcase-heading">Design for every touchpoint</span>}
        intro="An illustrative look at the kinds of design assets we create. These are sample visuals, not client work."
      />
      <div className="mt-16 grid auto-rows-[220px] gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-hidden="true">
        {/* Logo / identity */}
        <Reveal className="card group relative row-span-2 overflow-hidden sm:col-span-2">
          <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_30%_20%,rgba(79,116,255,0.35),transparent),radial-gradient(60%_60%_at_80%_90%,rgba(139,92,246,0.3),transparent)]" />
          <div className="relative flex h-full flex-col items-center justify-center gap-6 p-8">
            <LogoMark className="h-28 w-28 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-[-6deg]" />
            <div className="text-center">
              <p className="font-display text-3xl font-bold tracking-tight text-white">Brand Identity</p>
              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-mist-400">Logo · Colour · Type</p>
            </div>
          </div>
          <span className="absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.16em] text-mist-400">Logo & Identity</span>
        </Reveal>

        {/* Business card */}
        <Reveal delay={80} className="card group relative overflow-hidden">
          <div className="flex h-full items-center justify-center p-6">
            <div className="relative h-24 w-40 transition-transform duration-700 group-hover:-rotate-6">
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-lg bg-champagne/90" />
              <div className="absolute inset-0 flex flex-col justify-between rounded-lg border border-white/10 bg-ink-800 p-3">
                <div className="h-4 w-4 rounded bg-gradient-to-br from-azure-400 to-iris-500" />
                <div className="space-y-1">
                  <div className="h-1.5 w-16 rounded-full bg-white/70" />
                  <div className="h-1 w-10 rounded-full bg-white/30" />
                </div>
              </div>
            </div>
          </div>
          <span className="absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.16em] text-mist-400">Business Cards</span>
        </Reveal>

        {/* Social */}
        <Reveal delay={160} className="card group relative overflow-hidden">
          <div className="grid h-full grid-cols-2 gap-2 p-5 pb-12">
            <div className="rounded-lg bg-gradient-to-br from-rose-400/70 to-amber-300/60 transition-transform duration-500 group-hover:scale-95" />
            <div className="rounded-lg bg-gradient-to-br from-azure-500/70 to-iris-500/60 transition-transform duration-500 group-hover:scale-95" />
            <div className="rounded-lg bg-gradient-to-br from-iris-500/60 to-ink-600 transition-transform duration-500 group-hover:scale-95" />
            <div className="flex items-center justify-center rounded-lg bg-white/90 font-serif text-xl italic text-ink-950 transition-transform duration-500 group-hover:scale-95">
              Sale
            </div>
          </div>
          <span className="absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.16em] text-mist-400">Social Media</span>
        </Reveal>

        {/* Packaging */}
        <Reveal delay={80} className="card group relative overflow-hidden">
          <div className="flex h-full items-end justify-center gap-3 p-6 pb-14">
            <div className="h-24 w-12 rounded-t-[18px] rounded-b-md bg-gradient-to-b from-fuchsia-200 to-iris-400 transition-transform duration-500 group-hover:-translate-y-2" />
            <div className="h-32 w-16 rounded-t-md rounded-b-md bg-gradient-to-b from-champagne to-amber-600/80 transition-transform duration-500 [transition-delay:60ms] group-hover:-translate-y-2" />
            <div className="h-20 w-14 rounded-md bg-gradient-to-b from-azure-300 to-azure-600 transition-transform duration-500 [transition-delay:120ms] group-hover:-translate-y-2" />
          </div>
          <span className="absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.16em] text-mist-400">Packaging</span>
        </Reveal>

        {/* Banner */}
        <Reveal delay={160} className="card group relative overflow-hidden">
          <div className="flex h-full items-center p-5 pb-12">
            <div className="w-full overflow-hidden rounded-xl bg-gradient-to-r from-azure-600 via-iris-500 to-fuchsia-400 p-4 transition-transform duration-500 group-hover:scale-[1.03]">
              <p className="font-display text-lg font-extrabold leading-tight text-white">New Season</p>
              <p className="text-[11px] text-white/80">Discover the collection</p>
              <div className="mt-3 h-5 w-16 rounded-full bg-white" />
            </div>
          </div>
          <span className="absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.16em] text-mist-400">Banners & Ads</span>
        </Reveal>
      </div>
    </Section>
  );
}

export default function GraphicDesignPage() {
  return (
    <ServicePageTemplate
      name="Graphic Design"
      path="/services/graphic-design"
      slugParam="graphic-design"
      eyebrow="Graphic Design Services"
      title={
        <>
          Design that makes your brand <span className="accent-serif text-gradient">unforgettable.</span>
        </>
      }
      intro="From logos and complete brand identities to social media graphics, advertising creatives and packaging, we create professional graphic design that helps your business look the part and stand apart."
      visual={<DesignVisual />}
      overview={{
        heading: "First impressions are visual",
        body: [
          "People form opinions about a brand in moments — often before they’ve read a single word. Professional design ensures those first impressions work in your favour.",
          "Our graphic design services cover everything from the foundations of your identity to the everyday creative your marketing relies on. Every piece is designed specifically for your brand, audience and purpose.",
          "The result is a cohesive visual language that feels premium, communicates clearly and stays consistent across every channel your customers see.",
        ],
      }}
      servicesHeading="Our graphic design services"
      servicesIntro="Creative design for digital, print and everything in between."
      services={services}
      extra={<DesignShowcase />}
      benefitsHeading={
        <>
          Why professional design <span className="accent-serif text-gradient">matters</span>
        </>
      }
      benefitsIntro="Great design is an investment in how your business is perceived — and remembered."
      benefits={benefits}
      processHeading="Our creative workflow"
      processIntro="A collaborative workflow that turns your ideas into polished, ready-to-use designs."
      process={process}
      faqs={designFaqs}
      cta={{
        title: (
          <>
            Let’s design a brand people <span className="accent-serif text-gradient">remember.</span>
          </>
        ),
        text: "Tell us about your brand and what you need designed — we’ll share ideas, a timeline and a clear proposal.",
        label: "Start a Design Project",
      }}
    />
  );
}
