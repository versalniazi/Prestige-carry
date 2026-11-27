import type { ReactNode } from "react";
import { PageHero } from "./PageHero";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

export function LegalPage({
  title,
  path,
  intro,
  updated,
  children,
}: {
  title: string;
  path: string;
  intro: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: title, path }])} />
      <PageHero eyebrow="Legal" breadcrumbs={[{ label: title, href: path }]} title={title} intro={intro} />
      <section className="pb-24">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[0.05] p-5 text-sm leading-relaxed text-amber-100/90">
              <strong className="text-amber-50">Draft notice:</strong> This document is a general draft provided for
              information. It should be reviewed by a qualified legal professional and adjusted to reflect the
              company’s actual legal circumstances, jurisdiction and practices before being relied upon.
            </div>
            <p className="mt-8 text-sm text-mist-500">Last updated: {updated}</p>
            <article className="prose-legal mt-4">{children}</article>
          </div>
        </div>
      </section>
    </>
  );
}
