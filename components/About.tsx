import { IdCard } from "@/components/IdCard";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/lib/content";

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 py-16 sm:scroll-mt-24 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-5 md:grid-cols-2 md:gap-16 md:px-8">
        {/* Linke Spalte: Ausweis-Karte */}
        <div className="flex justify-center">
          <IdCard />
        </div>

        {/* Rechte Spalte: Text */}
        <div>
          <SectionHeading
            title="Hallo, ich bin Alperen."
            subtitle="Ich gestalte und entwickle Webseiten und Logos für kleine Unternehmen. Als Einzelunternehmer in Dornbirn begleite ich Ihr Projekt persönlich – von der ersten Idee bis zur fertigen, gehosteten Seite."
          />

          <dl className="space-y-4 border-t border-white/15 pt-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:gap-8">
              <dt className="w-28 shrink-0 text-sm text-muted">Inhaber</dt>
              <dd className="break-words text-white">{site.owner}</dd>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:gap-8">
              <dt className="w-28 shrink-0 text-sm text-muted">Standort</dt>
              <dd className="text-white">{site.location}</dd>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:gap-8">
              <dt className="w-28 shrink-0 text-sm text-muted">E-Mail</dt>
              <dd>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all text-white underline decoration-accent decoration-2 underline-offset-4 transition hover:text-accent"
                >
                  {site.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
