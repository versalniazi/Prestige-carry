import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { CompanyDetails, legalIdentity } from "./CompanyDetails";
import { legalLinks, mainNav, serviceLinks, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink-950">
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full bg-azure-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="container relative">
        <div className="grid gap-12 py-16 sm:py-20 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-mist-400">
              A digital services agency helping businesses, startups and brands grow online through strategic digital
              marketing, high-performing websites and distinctive graphic design.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-8 inline-flex max-w-full items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] py-2 pl-2 pr-5 text-sm text-white transition-colors hover:border-azure-400/40"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-azure-500 to-iris-500">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="truncate">{site.email}</span>
            </a>
            <CompanyDetails className="mt-6" />
          </div>

          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-500">Services</h2>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[15px] text-mist-300 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-[15px] text-mist-300 transition-colors hover:text-white">
                  All Services
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-500">Company</h2>
            <ul className="mt-5 space-y-3">
              {mainNav
                .filter((l) => l.label !== "Services")
                .map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[15px] text-mist-300 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-500">Get started</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-mist-400">Have a project in mind? We&apos;d love to hear about it.</p>
            <Link
              href="/contact"
              className="group mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-white"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="hairline" />
        <div className="flex flex-col gap-4 py-8 text-sm text-mist-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl">
            © {year} {legalIdentity(site.name)}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
