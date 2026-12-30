import { SectionHeading } from "@/components/SectionHeading";
import { whyAxeon } from "@/lib/content";

export function WhyAxeon() {
  return (
    <section
      id="why"
      className="relative scroll-mt-20 py-16 sm:scroll-mt-24 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5 md:px-8">
        <SectionHeading
          title="Warum Axeon?"
          subtitle="Persönliche Betreuung für Ihren digitalen Erfolg."
        />

        <div className="grid gap-10 md:grid-cols-3 md:gap-0">
          {whyAxeon.map((item, index) => (
            <div
              key={item.title}
              className={`md:px-8 ${
                index === 0 ? "md:pl-0" : "md:border-l md:border-border"
              } ${index === whyAxeon.length - 1 ? "md:pr-0" : ""}`}
            >
              <h3 className="font-display text-2xl font-semibold leading-snug text-white">
                {item.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
