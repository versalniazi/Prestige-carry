import { Mail } from "lucide-react";
import { ButtonLink } from "./ui";
import { Reveal } from "./Reveal";
import { site } from "@/lib/site";

export function CtaSection({
  title = (
    <>
      Ready to build something <span className="accent-serif text-gradient">exceptional?</span>
    </>
  ),
  text = "Tell us where your business is today and where you want it to go. We’ll come back with honest advice and a clear plan to get there.",
  primaryLabel = "Start Your Project",
  primaryHref = "/contact",
}: {
  title?: React.ReactNode;
  text?: string;
  primaryLabel?: string;
  primaryHref?: string;
}) {
  return (
    <section className="relative py-20 sm:py-28" aria-labelledby="cta-heading">
      <div className="container">
        <Reveal>
          <div className="gradient-border noise relative overflow-hidden rounded-[28px] bg-ink-900 px-6 py-16 text-center sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute -left-24 -top-24 h-72 w-72 animate-drift rounded-full bg-azure-500/25 blur-3xl" />
              <div className="absolute -bottom-24 -right-16 h-80 w-80 animate-drift rounded-full bg-iris-500/20 blur-3xl [animation-delay:-8s]" />
              <div className="grid-bg absolute inset-0 opacity-60" />
            </div>
            <div className="relative mx-auto max-w-2xl">
              <h2 id="cta-heading" className="text-balance text-3xl font-bold leading-[1.1] sm:text-5xl">
                {title}
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-mist-300 sm:text-lg">{text}</p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <ButtonLink href={primaryHref} size="lg" arrow>
                  {primaryLabel}
                </ButtonLink>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex max-w-full items-center gap-2 text-sm font-medium text-mist-300 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{site.email}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
