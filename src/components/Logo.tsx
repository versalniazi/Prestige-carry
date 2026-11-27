import Link from "next/link";
import { site } from "@/lib/site";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="pc-g" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9DB6FF" />
          <stop offset="0.55" stopColor="#4F74FF" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="11" fill="#0B1020" stroke="url(#pc-g)" strokeWidth="1.5" />
      {/* Stylised “P” whose bowl lifts into an upward “carry” stroke */}
      <path
        d="M13 30V11h8.2a6.3 6.3 0 0 1 0 12.6H17"
        stroke="url(#pc-g)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M24.5 28.5 30 23m0 0h-4.6M30 23v4.6" stroke="#E9D8B4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="group flex items-center gap-3" aria-label={`${site.name} — home`}>
      <LogoMark className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[-6deg]" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-bold tracking-tight text-white">Prestige Carry</span>
        <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.32em] text-mist-400">Limited</span>
      </span>
    </Link>
  );
}
