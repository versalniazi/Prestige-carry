import { Reveal } from "./Reveal";

export type Step = { title: string; text: string };

export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <Reveal as="li" key={step.title} delay={i * 90} className="h-full">
          <div className="card card-hover group h-full p-7">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-semibold text-azure-300">{String(i + 1).padStart(2, "0")}</span>
              <span className="h-px flex-1 translate-y-px bg-gradient-to-r from-azure-400/40 to-transparent ml-4" aria-hidden="true" />
            </div>
            <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-mist-400">{step.text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
