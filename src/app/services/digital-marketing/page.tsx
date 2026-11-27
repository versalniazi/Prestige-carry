import type { Metadata } from "next";
import {
  Search,
  Megaphone,
  Users,
  MousePointerClick,
  Target,
  Globe,
  PenLine,
  Compass,
  ScanSearch,
  Eye,
  Rocket,
  Store,
  Building2,
  UserRound,
  ShoppingBag,
} from "lucide-react";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import { MarketingVisual } from "@/components/visuals";
import { Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { marketingFaqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Digital Marketing Agency Services — SEO, Social Media & Paid Ads",
  description:
    "Digital marketing services from Prestige Carry Limited: SEO, social media marketing and management, Google Ads, Meta Ads, content marketing, audience research and strategy.",
  path: "/services/digital-marketing",
});

const services = [
  { icon: Search, title: "Search Engine Optimization (SEO)", text: "Technical improvements, on-page optimisation and content planning that help your website earn more visibility in organic search results over time." },
  { icon: Megaphone, title: "Social Media Marketing", text: "Platform-specific campaigns and content that build awareness, spark engagement and grow a community around your brand." },
  { icon: Users, title: "Social Media Management", text: "Consistent posting, content calendars, community engagement and profile optimisation — handled for you, in your brand voice." },
  { icon: MousePointerClick, title: "Paid Advertising", text: "Targeted paid campaigns that put your offer in front of the people most likely to be interested, with budgets you control." },
  { icon: Target, title: "Google Ads Campaign Management", text: "Search, display and other Google Ads campaigns — structured, written, tracked and refined to make the most of your spend." },
  { icon: Globe, title: "Meta Ads Campaign Management", text: "Facebook and Instagram campaigns with audience targeting, creative testing and ongoing optimisation." },
  { icon: PenLine, title: "Content Marketing", text: "Helpful articles, guides and social content that answer your customers’ questions and position you as a trusted expert." },
  { icon: Compass, title: "Digital Marketing Strategy", text: "A clear roadmap that connects your goals, audience, channels, budget and measurement into one practical plan." },
  { icon: ScanSearch, title: "Audience Research", text: "Understanding who your customers are, what they care about and where they spend time online — so every message lands." },
  { icon: Eye, title: "Brand Visibility Optimization", text: "Strengthening how and where your brand appears online, from search listings and profiles to consistent messaging across channels." },
];

const benefits = [
  { title: "Reach people actively looking", text: "Search and paid campaigns can connect you with customers at the moment they’re searching for what you offer." },
  { title: "Measurable activity", text: "Digital channels provide data on reach, clicks and enquiries, so you can see what’s working and adjust." },
  { title: "Flexible budgets", text: "Start small, learn quickly and scale the activities that perform best for your business." },
  { title: "Precise targeting", text: "Focus your marketing on specific audiences, interests and behaviours instead of broadcasting to everyone." },
  { title: "Stronger brand awareness", text: "Consistent, quality content keeps your brand visible and familiar to the people who matter." },
  { title: "Long-term growth foundations", text: "SEO and content keep working for you over time, building a valuable asset for your business." },
];

const process = [
  { title: "Research & audit", text: "We review your current presence, competitors and audience to identify opportunities and quick wins." },
  { title: "Strategy & planning", text: "We define objectives, channels, messaging, budget and the metrics we’ll use to measure progress." },
  { title: "Launch & manage", text: "We create content and campaigns, set up tracking and manage everything day to day." },
  { title: "Measure & optimise", text: "We review performance, report clearly and continuously refine what we do to improve outcomes." },
];

const idealClients = [
  { icon: Rocket, title: "Startups", text: "Launching a new brand and need to build awareness and an audience from the ground up." },
  { icon: Store, title: "Small businesses", text: "Looking to attract more local or online customers without wasting budget." },
  { icon: ShoppingBag, title: "E-commerce brands", text: "Wanting more qualified traffic to their store and better-performing ad campaigns." },
  { icon: UserRound, title: "Entrepreneurs & creators", text: "Building a personal or professional brand and growing a loyal following." },
  { icon: Building2, title: "Established companies", text: "Ready to modernise their marketing, refresh their strategy or add new channels." },
];

export default function DigitalMarketingPage() {
  return (
    <ServicePageTemplate
      name="Digital Marketing"
      path="/services/digital-marketing"
      slugParam="digital-marketing"
      eyebrow="Digital Marketing Services"
      title={
        <>
          Digital marketing that puts your brand <span className="accent-serif text-gradient">in front of the right people.</span>
        </>
      }
      intro="From SEO and social media to Google and Meta advertising, we plan and manage digital marketing that helps your business get discovered, build trust and generate meaningful enquiries."
      visual={<MarketingVisual />}
      overview={{
        heading: "Strategic marketing, not guesswork",
        body: [
          "Today, most customer journeys begin online — with a search, a scroll or a recommendation. Being visible in those moments, with the right message, is what separates growing businesses from the rest.",
          "Our digital marketing services combine careful research, clear strategy and consistent execution. We focus on the channels that make sense for your business, communicate transparently about what we’re doing and why, and keep refining based on real data.",
          "We don’t promise guaranteed rankings, sales or overnight results — nobody honestly can. What we do promise is professional, ethical marketing built around your goals.",
        ],
      }}
      servicesHeading="Our digital marketing services"
      servicesIntro="Choose a single service or combine several into a complete marketing programme."
      services={services}
      extra={
        <Section labelledBy="ideal-heading">
          <SectionHeading
            eyebrow="Who it’s for"
            title={<span id="ideal-heading">Ideal clients</span>}
            intro="Our digital marketing services are a great fit for businesses at many different stages."
          />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {idealClients.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal as="li" key={c.title} delay={i * 70} className="h-full">
                  <div className="card card-hover h-full p-6">
                    <Icon className="h-6 w-6 text-champagne" aria-hidden="true" />
                    <h3 className="mt-5 text-base font-semibold">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist-400">{c.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </Section>
      }
      benefitsHeading={
        <>
          Why invest in <span className="accent-serif text-gradient">digital marketing?</span>
        </>
      }
      benefitsIntro="Done well, digital marketing helps your business grow in ways traditional advertising rarely can."
      benefits={benefits}
      processHeading="Our marketing process"
      processIntro="A structured, transparent approach that keeps your marketing focused and accountable."
      process={process}
      faqs={marketingFaqs}
      cta={{
        title: (
          <>
            Let’s grow your <span className="accent-serif text-gradient">online visibility.</span>
          </>
        ),
        text: "Tell us about your business and goals, and we’ll recommend a digital marketing approach that fits your audience and budget.",
        label: "Discuss Your Marketing",
      }}
    />
  );
}
