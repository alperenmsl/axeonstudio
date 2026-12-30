import { site } from "@/lib/content";

export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="bg-accent text-black">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 sm:px-5 sm:py-20 md:flex-row md:items-end md:justify-between md:px-8">
        <div className="max-w-2xl">
          <h2
            id="cta-title"
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl"
          >
            Lassen Sie uns über Ihre Website sprechen.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-black/75">
            Schildern Sie mir kurz Ihr Vorhaben. Ich melde mich in der Regel
            innerhalb von 24 Stunden mit einem klaren, unverbindlichen Angebot.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 md:items-end">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-black px-8 py-4 text-sm font-semibold text-white transition hover:bg-black/85"
          >
            Projekt anfragen
          </a>
          <a
            href={`mailto:${site.email}`}
            className="text-sm font-semibold underline decoration-black/40 decoration-2 underline-offset-4 transition hover:decoration-black"
          >
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
