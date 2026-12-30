import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section
      id="services"
      className="relative scroll-mt-20 py-16 sm:scroll-mt-24 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5 md:px-8">
        <SectionHeading
          title="Was ich für Sie tue"
          subtitle="Von der ersten Skizze bis zum Hosting – alles aus einer Hand."
        />

        <ul className="border-t border-white/15">
          {services.map((service) => (
            <li key={service.title} className="group border-b border-white/15">
              <div className="grid gap-3 py-7 transition-all duration-300 md:grid-cols-[1.4fr_1fr] md:items-baseline md:gap-10 md:py-9 md:group-hover:pl-4">
                <h3 className="font-display text-3xl font-bold leading-tight tracking-tight text-white transition-colors duration-300 group-hover:text-accent sm:text-4xl lg:text-5xl">
                  {service.title}
                </h3>
                <p className="max-w-md leading-relaxed text-muted transition-colors duration-300 group-hover:text-white/80">
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="mt-10 inline-block text-sm font-semibold text-white underline decoration-accent decoration-2 underline-offset-4 transition hover:text-accent"
        >
          Projekt besprechen
        </a>
      </div>
    </section>
  );
}
