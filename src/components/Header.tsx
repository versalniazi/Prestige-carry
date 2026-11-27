"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Megaphone, CodeXml, PenTool, Menu, X, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { mainNav, serviceLinks, site } from "@/lib/site";

const serviceIcons = [Megaphone, CodeXml, PenTool];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Lock scroll when mobile menu open; close on Escape
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Close dropdown on outside click
  useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [servicesOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const openNow = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140);
  };

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? "border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink-950"
      >
        Skip to content
      </a>
      <nav className="container flex h-[72px] items-center justify-between" aria-label="Main">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) =>
            item.label === "Services" ? (
              <li key={item.href} ref={dropdownRef} className="relative" onMouseEnter={openNow} onMouseLeave={closeSoon}>
                <button
                  type="button"
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive("/services") ? "text-white" : "text-mist-300 hover:text-white"
                  }`}
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  onClick={() => setServicesOpen((v) => !v)}
                >
                  Services
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="services-menu"
                  className={`absolute left-1/2 top-full w-[440px] -translate-x-1/2 pt-3 transition-all duration-300 ${
                    servicesOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
                  }`}
                >
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
                    <ul>
                      {serviceLinks.map((s, i) => {
                        const Icon = serviceIcons[i];
                        return (
                          <li key={s.href}>
                            <Link
                              href={s.href}
                              className="group flex items-start gap-4 rounded-xl p-3.5 transition-colors hover:bg-white/[0.05]"
                            >
                              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br from-azure-500/20 to-iris-500/10 text-azure-300">
                                <Icon className="h-5 w-5" aria-hidden="true" />
                              </span>
                              <span>
                                <span className="flex items-center gap-1 text-sm font-semibold text-white">
                                  {s.label}
                                  <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                                </span>
                                <span className="mt-0.5 block text-[13px] text-mist-400">{s.description}</span>
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                    <Link
                      href="/services"
                      className="mt-1 flex items-center justify-between rounded-xl bg-white/[0.03] px-4 py-3 text-[13px] font-medium text-mist-300 transition-colors hover:text-white"
                    >
                      View all services
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </li>
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive(item.href) ? "text-white" : "text-mist-300 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span className="absolute inset-x-4 -bottom-0.5 h-px bg-gradient-to-r from-azure-400 to-iris-400" aria-hidden="true" />
                  )}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="group hidden h-10 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-azure-300 sm:inline-flex"
          >
            Let&apos;s Talk
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>

      {/* Mobile menu (outside <header>: its backdrop-filter would otherwise trap position:fixed) */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-ink-950/[0.98] backdrop-blur-xl transition-all duration-500 lg:hidden ${
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="container flex min-h-full flex-col pb-10 pt-6">
          <ul className="flex flex-col">
            {mainNav.map((item, i) => (
              <li
                key={item.href}
                className={`border-b border-white/[0.06] transition-all duration-500 ${
                  mobileOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
                style={{ transitionDelay: mobileOpen ? `${80 + i * 45}ms` : "0ms" }}
              >
                {item.label === "Services" ? (
                  <>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-4 font-display text-2xl font-semibold text-white"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((v) => !v)}
                    >
                      Services
                      <ChevronDown
                        className={`h-5 w-5 text-mist-400 transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ${mobileServicesOpen ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]"}`}
                    >
                      <ul className="overflow-hidden">
                        {[{ label: "All Services", href: "/services" }, ...serviceLinks].map((s) => (
                          <li key={s.href}>
                            <Link
                              href={s.href}
                              tabIndex={mobileServicesOpen ? 0 : -1}
                              className="flex items-center justify-between py-2.5 pl-1 text-base text-mist-300 hover:text-white"
                            >
                              {s.label}
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`block py-4 font-display text-2xl font-semibold ${
                      isActive(item.href) ? "text-gradient" : "text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10">
            <Link
              href="/contact"
              className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-azure-500 to-iris-500 font-semibold text-white"
            >
              Start Your Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="mt-5 flex items-center justify-center gap-2 break-all text-sm text-mist-400 hover:text-white"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
