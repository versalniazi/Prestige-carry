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
            <p className="text-sm text-mist-500">Last updated: {updated}</p>
            <article className="prose-legal mt-4">{children}</article>
          </div>
        </div>
      </section>
    </>
  );
}
