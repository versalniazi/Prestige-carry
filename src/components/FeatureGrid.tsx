import type { LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";

export type Feature = { icon: LucideIcon; title: string; text: string; points?: string[] };

export function FeatureGrid({ items, columns = 3 }: { items: Feature[]; columns?: 2 | 3 | 4 }) {
  const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <ul className={`grid gap-5 ${cols}`}>
      {items.map((f, i) => {
        const Icon = f.icon;
        return (
          <Reveal as="li" key={f.title} delay={(i % 3) * 80} className="h-full">
            <div className="card card-hover group h-full p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-azure-500/20 to-iris-500/10 text-azure-300 transition-all duration-500 group-hover:scale-110 group-hover:text-white">
                <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-lg font-semibold">{f.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-mist-400">{f.text}</p>
              {f.points && (
                <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-5">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-mist-300">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-azure-400" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}

export function CheckList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      {items.map((b, i) => (
        <Reveal as="li" key={b.title} delay={(i % 2) * 80} className="flex gap-4">
          <span
            className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-azure-500 to-iris-500 text-white"
            aria-hidden="true"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3.5 8.5 3 3 6-7" />
            </svg>
          </span>
          <div>
            <h3 className="text-base font-semibold">{b.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-mist-400">{b.text}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
