import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  className?: string;
  arrow?: boolean;
};

export function ButtonLink({ href, children, variant = "primary", size = "md", className = "", arrow = false }: ButtonProps) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-offset-4 whitespace-nowrap";
  const sizes = size === "lg" ? "h-[52px] px-7 text-[15px]" : "h-11 px-5 text-sm";
  const variants = {
    primary:
      "bg-gradient-to-r from-azure-500 to-iris-500 text-white shadow-glow hover:shadow-[0_0_0_1px_rgba(157,182,255,0.5),0_24px_70px_-18px_rgba(79,116,255,0.7)] hover:-translate-y-0.5",
    secondary:
      "border border-white/15 bg-white/[0.03] text-white hover:border-white/30 hover:bg-white/[0.07] hover:-translate-y-0.5",
    ghost: "text-mist-200 hover:text-white",
  }[variant];
  return (
    <Link href={href} className={`${base} ${sizes} ${variants} ${className}`}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
    </Link>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-azure-300 ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-azure-400 to-iris-400" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
}) {
  const alignCls = align === "center" ? "mx-auto text-center items-center" : "items-start text-left";
  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${alignCls}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag className="text-balance text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-[2.85rem]">{title}</Tag>
      {intro && <p className="text-pretty text-base leading-relaxed text-mist-300 sm:text-lg">{intro}</p>}
    </div>
  );
}

export function Section({
  children,
  className = "",
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative py-20 sm:py-28 ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}
