import { SectionHeading } from "@/components/SectionHeading";
import { processSteps } from "@/lib/content";

export function Process() {
  return (
    <section
      id="process"
      className="relative scroll-mt-20 py-16 sm:scroll-mt-24 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5 md:px-8">
        <SectionHeading
          title="So arbeiten wir zusammen"
          subtitle="In vier Schritten von der Idee zur fertigen Seite."
        />

        <ol className="grid gap-10 md:grid-cols-4 md:gap-8">
          {processSteps.map((step, index) => (
            <li key={step.title} className="border-t border-white/15 pt-6">
              <span className="font-display text-5xl font-bold leading-none text-accent">
                {index + 1}
              </span>
              <h3 className="font-display mt-6 text-xl font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
