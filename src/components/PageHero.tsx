import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Eyebrow } from "./ui";

export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  breadcrumbs: { label: string; href: string }[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="noise relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-azure-500/15 blur-[100px]" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-iris-500/10 blur-3xl" />
      </div>
      <div className="container relative">
        <nav aria-label="Breadcrumb" className="mb-8 animate-fade-up">
          <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-mist-500">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            {breadcrumbs.map((b, i) => (
              <li key={b.href} className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                {i === breadcrumbs.length - 1 ? (
                  <span aria-current="page" className="text-mist-300">
                    {b.label}
                  </span>
                ) : (
                  <Link href={b.href} className="transition-colors hover:text-white">
                    {b.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className={aside ? "grid items-center gap-14 lg:grid-cols-2" : ""}>
          <div className="max-w-3xl">
            <div className="animate-fade-up [animation-delay:80ms]">
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
            <h1 className="mt-6 animate-fade-up text-balance text-4xl font-bold leading-[1.05] tracking-tight [animation-delay:160ms] sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl animate-fade-up text-pretty text-lg leading-relaxed text-mist-300 [animation-delay:240ms]">
              {intro}
            </p>
            {children && <div className="mt-10 animate-fade-up [animation-delay:320ms]">{children}</div>}
          </div>
          {aside && <div className="animate-fade-up [animation-delay:300ms]">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
