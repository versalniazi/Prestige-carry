import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Clock, FileText, MessagesSquare } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { CompanyDetails, hasCompanyDetails } from "@/components/CompanyDetails";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us — Start Your Project",
  description:
    "Contact Prestige Carry Limited about digital marketing, website development or graphic design. Send an enquiry or email Prestigecarrylimited1@gmail.com.",
  path: "/contact",
});

const nextSteps = [
  { icon: MessagesSquare, title: "We review your enquiry", text: "We read every message carefully to understand your goals." },
  { icon: Clock, title: "We get in touch", text: "We reply by email to discuss your project and ask any questions." },
  { icon: FileText, title: "You receive a proposal", text: "A clear outline of scope, timeline and cost — no obligation." },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <PageHero
        eyebrow="Contact"
        breadcrumbs={[{ label: "Contact", href: "/contact" }]}
        title={
          <>
            Let’s talk about <span className="accent-serif text-gradient">your project.</span>
          </>
        }
        intro="Whether you have a detailed brief or just the start of an idea, we’d love to hear from you. Tell us a little about your business and what you’d like to achieve, and we’ll be in touch."
      />

      <Section className="pt-0 sm:pt-0" labelledBy="contact-form-heading">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-10">
          <aside className="space-y-6">
            <div className="gradient-border relative overflow-hidden rounded-3xl bg-ink-900 p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-azure-500/20 blur-3xl" aria-hidden="true" />
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-azure-500 to-iris-500 text-white">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-xl font-semibold">Email us directly</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-mist-400">
                Prefer email? Send your enquiry straight to our inbox.
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-5 block font-display text-[15px] [overflow-wrap:anywhere] sm:text-lg font-semibold text-white underline decoration-azure-400/40 underline-offset-[6px] transition-colors hover:decoration-azure-300"
              >
                {site.email}
              </a>
            </div>

            {hasCompanyDetails && (
              <div className="card p-8">
                <h2 className="text-xl font-semibold">Company details</h2>
                <CompanyDetails className="mt-5" />
              </div>
            )}

            <div className="card p-8">
              <h2 className="text-xl font-semibold">What happens next?</h2>
              <ol className="mt-6 space-y-6">
                {nextSteps.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <li key={s.title} className="flex gap-4">
                      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-azure-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">Step {i + 1}</span>
                      </span>
                      <div>
                        <h3 className="text-[15px] font-semibold">{s.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-mist-400">{s.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <p className="px-2 text-sm leading-relaxed text-mist-500">
              Looking for quick answers? Visit our{" "}
              <Link href="/faqs" className="text-mist-300 underline underline-offset-2 hover:text-white">
                FAQs
              </Link>
              .
            </p>
          </aside>

          <div className="card p-6 sm:p-10">
            <h2 id="contact-form-heading" className="text-2xl font-bold">
              Send us a message
            </h2>
            <p className="mb-8 mt-2 text-[15px] text-mist-400">
              Share a few details and we’ll respond as soon as we can.
            </p>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
