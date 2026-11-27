import Image from "next/image";
import type { Project } from "@/data/portfolio";

/** Generated artwork for a project card. Uses the project's image if provided. */
export function ProjectArt({ project, priority = false }: { project: Project; priority?: boolean }) {
  const [a, b] = project.palette;

  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={project.imageAlt ?? project.title}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
    );
  }

  return (
    <div
      className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]"
      style={{ background: `radial-gradient(120% 90% at 0% 0%, ${a}55, transparent 60%), radial-gradient(100% 80% at 100% 100%, ${b}55, transparent 60%), #0B1020` }}
      role="img"
      aria-label={`Illustrative artwork for ${project.title}`}
    >
      <div className="grid-bg absolute inset-0 opacity-50" />
      {project.category === "Website Development" && <WebArt a={a} b={b} />}
      {project.category === "Graphic Design" && <DesignArt a={a} b={b} />}
      {project.category === "Digital Marketing" && <MarketingArt a={a} b={b} />}
    </div>
  );
}

function WebArt({ a, b }: { a: string; b: string }) {
  return (
    <div className="absolute inset-x-[12%] bottom-0 top-[16%] overflow-hidden rounded-t-xl border border-white/15 bg-ink-900/80 shadow-2xl">
      <div className="flex gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
      </div>
      <div className="space-y-2 p-3">
        <div className="h-14 rounded-md" style={{ background: `linear-gradient(120deg, ${a}, ${b})` }} />
        <div className="grid grid-cols-3 gap-2">
          <div className="h-10 rounded bg-white/10" />
          <div className="h-10 rounded bg-white/10" />
          <div className="h-10 rounded bg-white/10" />
        </div>
        <div className="h-1.5 w-2/3 rounded-full bg-white/20" />
        <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
      </div>
    </div>
  );
}

function DesignArt({ a, b }: { a: string; b: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative h-[58%] aspect-square">
        <div className="absolute inset-0 rounded-full border-[10px] opacity-90" style={{ borderColor: a }} />
        <div className="absolute inset-[24%] rotate-45 rounded-2xl" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} />
      </div>
      <div className="absolute bottom-5 left-5 flex gap-1.5">
        {[a, b, "#ffffff", "#222B4A"].map((c) => (
          <span key={c} className="h-4 w-4 rounded-full border border-white/20" style={{ background: c }} />
        ))}
      </div>
      <span className="absolute right-5 top-4 font-serif text-3xl italic text-white/80">Aa</span>
    </div>
  );
}

function MarketingArt({ a, b }: { a: string; b: string }) {
  const bars = [30, 45, 38, 60, 52, 74, 88];
  return (
    <div className="absolute inset-0 p-[10%]">
      <div className="flex h-full items-end gap-2">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-md"
            style={{ height: `${h}%`, background: `linear-gradient(to top, ${a}33, ${i === bars.length - 1 ? b : a})` }}
          />
        ))}
      </div>
      <svg className="absolute inset-[10%] h-[80%] w-[80%] overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M0 72 L16 58 L33 64 L50 40 L66 46 L83 24 L100 10" fill="none" stroke="#fff" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeOpacity="0.85" />
      </svg>
    </div>
  );
}
