/**
 * Decorative, code-built illustrations (no external images → nothing can break,
 * everything stays crisp at any resolution). All are aria-hidden.
 */
import { Check, Search, TrendingUp, MousePointerClick, Sparkles } from "lucide-react";

export function BrowserFrame({
  children,
  url = "yourbrand.com",
  className = "",
}: {
  children: React.ReactNode;
  url?: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-2xl shadow-black/60 ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-ink-850 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
        <div className="mx-auto flex h-6 w-1/2 min-w-[120px] items-center justify-center rounded-md bg-white/[0.04] text-[10px] text-mist-500">
          {url}
        </div>
      </div>
      {children}
    </div>
  );
}

/** Home hero composite: a website, a growth chart and a brand palette. */
export function HeroVisual() {
  const bars = [38, 52, 44, 66, 58, 78, 72, 92];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px] sm:aspect-[5/4.4]" aria-hidden="true">
      <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-azure-500/30 to-iris-500/20 blur-[90px]" />

      {/* Website mockup */}
      <BrowserFrame className="absolute left-0 top-[4%] w-[94%] animate-float [animation-delay:-2s] sm:top-[6%] sm:w-[82%]">
        <div className="space-y-4 p-5">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-16 rounded-full bg-white/70" />
            <div className="flex gap-2">
              <div className="h-2 w-8 rounded-full bg-white/15" />
              <div className="h-2 w-8 rounded-full bg-white/15" />
              <div className="h-2 w-8 rounded-full bg-white/15" />
            </div>
          </div>
          <div className="grid grid-cols-5 gap-4 pt-3">
            <div className="col-span-3 space-y-2.5">
              <div className="h-3.5 w-full rounded-full bg-gradient-to-r from-white/80 to-white/40" />
              <div className="h-3.5 w-4/5 rounded-full bg-gradient-to-r from-white/80 to-white/30" />
              <div className="h-2 w-full rounded-full bg-white/10" />
              <div className="h-2 w-2/3 rounded-full bg-white/10" />
              <div className="flex gap-2 pt-2">
                <div className="h-6 w-20 rounded-full bg-gradient-to-r from-azure-500 to-iris-500" />
                <div className="h-6 w-16 rounded-full border border-white/15" />
              </div>
            </div>
            <div className="col-span-2 rounded-xl bg-gradient-to-br from-azure-500/40 via-iris-500/30 to-transparent p-3">
              <div className="h-full min-h-[84px] rounded-lg border border-white/10 bg-ink-900/40" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-2 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <div className="h-5 w-5 rounded-md bg-azure-400/25" />
                <div className="h-1.5 w-full rounded-full bg-white/15" />
                <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </BrowserFrame>

      {/* Growth card */}
      <div className="card absolute bottom-0 right-0 w-[62%] animate-float sm:bottom-[4%] sm:w-[52%] bg-ink-900/90 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-mist-500">Campaign reach</p>
            <p className="mt-1 font-display text-lg font-bold text-white">Growing</p>
          </div>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
            <TrendingUp className="h-4 w-4" />
          </span>
        </div>
        <div className="mt-4 flex h-20 items-end gap-1.5">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 origin-bottom animate-grow-bar rounded-t-[3px] bg-gradient-to-t from-azure-600/50 to-azure-300"
              style={{ height: `${h}%`, animationDelay: `${300 + i * 90}ms` }}
            />
          ))}
        </div>
        <p className="mt-3 text-[9px] text-mist-500">Illustrative visual</p>
      </div>

      {/* Brand palette card */}
      <div className="card absolute right-[4%] top-0 hidden w-[38%] animate-float sm:block bg-ink-900/90 p-4 [animation-delay:-4s]">
        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-mist-500">Brand kit</p>
        <div className="mt-3 flex -space-x-2">
          {["bg-azure-500", "bg-iris-500", "bg-champagne", "bg-white", "bg-ink-600"].map((c) => (
            <span key={c} className={`h-7 w-7 rounded-full border-2 border-ink-900 ${c}`} />
          ))}
        </div>
        <p className="mt-3 font-serif text-2xl italic text-white">Aa</p>
      </div>

      {/* Floating chip */}
      <div className="absolute bottom-[18%] left-0 flex sm:bottom-[34%] sm:left-[-2%] items-center gap-2 rounded-full border border-white/10 bg-ink-900/90 px-3.5 py-2 text-[11px] font-medium text-white shadow-xl backdrop-blur animate-float [animation-delay:-1s]">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-azure-500 to-iris-500">
          <Check className="h-3 w-3" />
        </span>
        Launch ready
      </div>
    </div>
  );
}

/** Digital marketing hero illustration: search result + ad card + social engagement. */
export function MarketingVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[480px]" aria-hidden="true">
      <div className="absolute inset-[10%] rounded-full bg-azure-500/25 blur-[80px]" />
      <div className="card absolute left-0 top-[6%] w-[86%] bg-ink-900/90 p-5 animate-float">
        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5">
          <Search className="h-4 w-4 text-mist-400" />
          <span className="text-xs text-mist-300">best services near me</span>
        </div>
        <div className="mt-4 space-y-3">
          {[1, 0.55, 0.35].map((o, i) => (
            <div key={i} className="rounded-xl border border-white/[0.06] p-3" style={{ opacity: o }}>
              <div className="h-1.5 w-24 rounded-full bg-emerald-300/50" />
              <div className="mt-2 h-2.5 w-3/4 rounded-full bg-azure-300/80" />
              <div className="mt-2 h-1.5 w-full rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>
      <div className="card absolute bottom-[6%] right-0 w-[58%] bg-ink-900/90 p-4 animate-float [animation-delay:-3s]">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-mist-500">
          <MousePointerClick className="h-3.5 w-3.5 text-iris-300" /> Sponsored
        </div>
        <div className="mt-3 h-20 rounded-lg bg-gradient-to-br from-iris-500/60 via-azure-500/40 to-transparent" />
        <div className="mt-3 h-2 w-2/3 rounded-full bg-white/50" />
        <div className="mt-3 h-6 w-20 rounded-full bg-white/90" />
      </div>
      <div className="absolute bottom-[32%] left-[4%] flex items-center gap-2 rounded-full border border-white/10 bg-ink-900/95 px-3.5 py-2 text-[11px] font-medium text-white shadow-xl animate-float [animation-delay:-5s]">
        <Sparkles className="h-3.5 w-3.5 text-champagne" /> Audience insights
      </div>
    </div>
  );
}

/** Website development hero illustration: desktop + phone + code. */
export function DevVisual() {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[540px]" aria-hidden="true">
      <div className="absolute inset-[10%] rounded-full bg-iris-500/20 blur-[80px]" />
      <BrowserFrame className="absolute left-0 top-0 w-[88%] animate-float" url="store.yourbrand.com">
        <div className="grid grid-cols-3 gap-3 p-4">
          <div className="col-span-3 flex h-24 items-end rounded-xl bg-gradient-to-br from-azure-500/50 via-iris-500/30 to-ink-800 p-3">
            <div className="space-y-1.5">
              <div className="h-2.5 w-28 rounded-full bg-white/90" />
              <div className="h-1.5 w-20 rounded-full bg-white/40" />
            </div>
          </div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
              <div className="aspect-square rounded-md bg-gradient-to-br from-white/10 to-white/[0.02]" />
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/20" />
              <div className="mt-1.5 h-1.5 w-1/3 rounded-full bg-azure-300/60" />
            </div>
          ))}
        </div>
      </BrowserFrame>
      <div className="absolute bottom-0 right-[2%] w-[30%] animate-float rounded-[22px] border border-white/15 bg-ink-900 p-1.5 shadow-2xl shadow-black/60 [animation-delay:-3s]">
        <div className="overflow-hidden rounded-[17px] bg-ink-850">
          <div className="mx-auto mt-1.5 h-1.5 w-10 rounded-full bg-white/15" />
          <div className="space-y-2 p-2.5">
            <div className="h-16 rounded-lg bg-gradient-to-br from-azure-500/50 to-iris-500/30" />
            <div className="h-1.5 w-full rounded-full bg-white/20" />
            <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
            <div className="h-5 w-full rounded-full bg-gradient-to-r from-azure-500 to-iris-500" />
            <div className="grid grid-cols-2 gap-1.5">
              <div className="aspect-square rounded-md bg-white/[0.06]" />
              <div className="aspect-square rounded-md bg-white/[0.06]" />
            </div>
          </div>
        </div>
      </div>
      <div className="card absolute bottom-[8%] left-[4%] w-[52%] bg-ink-900/95 p-4 font-mono text-[10px] leading-5 animate-float [animation-delay:-5s]">
        <p><span className="text-iris-300">const</span> <span className="text-azure-300">site</span> = build({"{"}</p>
        <p className="pl-4">responsive: <span className="text-emerald-300">true</span>,</p>
        <p className="pl-4">fast: <span className="text-emerald-300">true</span>,</p>
        <p className="pl-4">seo: <span className="text-champagne">&quot;ready&quot;</span></p>
        <p>{"}"});</p>
      </div>
    </div>
  );
}

/** Graphic design hero illustration: logo artboard, palette and type specimen. */
export function DesignVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[480px]" aria-hidden="true">
      <div className="absolute inset-[10%] rounded-full bg-gradient-to-br from-iris-500/30 to-champagne/10 blur-[80px]" />
      <div className="card absolute left-[6%] top-[4%] flex aspect-square w-[58%] items-center justify-center bg-ink-900/90 animate-float">
        <div className="absolute inset-4 rounded-xl border border-dashed border-white/10" />
        <svg viewBox="0 0 120 120" className="h-1/2 w-1/2">
          <defs>
            <linearGradient id="dv-g" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#9DB6FF" />
              <stop offset="1" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="46" fill="none" stroke="url(#dv-g)" strokeWidth="6" />
          <path d="M40 78 60 38l20 40" fill="none" stroke="#E9D8B4" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="absolute left-3 top-3 h-2 w-2 rounded-full border border-azure-300 bg-ink-900" />
        <span className="absolute bottom-3 right-3 h-2 w-2 rounded-full border border-azure-300 bg-ink-900" />
      </div>
      <div className="card absolute right-0 top-[18%] w-[38%] space-y-2 bg-ink-900/90 p-3 animate-float [animation-delay:-2s]">
        {[
          ["bg-azure-500", "#4F74FF"],
          ["bg-iris-500", "#8B5CF6"],
          ["bg-champagne", "#E9D8B4"],
          ["bg-ink-600", "#222B4A"],
        ].map(([c, hex]) => (
          <div key={hex} className="flex items-center gap-2">
            <span className={`h-6 w-6 rounded-md ${c}`} />
            <span className="font-mono text-[10px] text-mist-400">{hex}</span>
          </div>
        ))}
      </div>
      <div className="card absolute bottom-[4%] left-0 w-[64%] bg-ink-900/90 p-5 animate-float [animation-delay:-4s]">
        <p className="font-serif text-5xl italic leading-none text-white">Aa</p>
        <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-mist-500">Typography system</p>
        <div className="mt-3 space-y-1.5">
          <div className="h-2 w-full rounded-full bg-white/20" />
          <div className="h-2 w-4/5 rounded-full bg-white/10" />
        </div>
      </div>
      <div className="absolute bottom-[14%] right-[4%] h-24 w-24 rotate-12 rounded-2xl bg-gradient-to-br from-champagne to-iris-400 opacity-90 shadow-2xl animate-float [animation-delay:-6s]" />
    </div>
  );
}
