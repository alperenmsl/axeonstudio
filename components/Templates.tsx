"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";

type Template = {
  id: string;
  title: string;
  description: string;
  href: string;
};

const templates: Template[] = [
  {
    id: "barbershop",
    title: "Barbershop",
    description:
      "Dunkle, edle Seite mit Leistungen, Team, Galerie und Online-Terminbuchung zum Ausprobieren.",
    href: "/demo/barbershop",
  },
  {
    id: "restaurant",
    title: "Restaurant",
    description:
      "Elegante Seite mit Speisekarte, Online-Reservierung und Live-Anpassung von Farbe, Schrift und Name zum Ausprobieren.",
    href: "/demo/restaurant",
  },
];

const FRAME_W = 1280;
const FRAME_H = 800;

/** Verkleinerter Live-Ausschnitt einer Demo-Seite */
function LivePreview({ href, title }: { href: string; title: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / FRAME_W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={boxRef}
      className="relative aspect-[16/10] overflow-hidden bg-[#0c0b0a]"
    >
      <iframe
        src={href}
        title={`Vorschau: ${title}`}
        loading="lazy"
        tabIndex={-1}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 border-0"
        style={{
          width: FRAME_W,
          height: FRAME_H,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      />
    </div>
  );
}

export function Templates() {
  return (
    <section
      id="templates"
      className="relative scroll-mt-20 py-16 sm:scroll-mt-24 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5 md:px-8">
        <SectionHeading
          title="Zwei Beispiele zum Ausprobieren"
          subtitle="Öffnen Sie eine Demo und klicken Sie sich durch: Buchung, Speisekarte, Anpassung."
        />

        <div className="grid gap-10 md:grid-cols-2 md:gap-8">
          {templates.map((t) => (
            <Link key={t.id} href={t.href} className="group block">
              <div className="overflow-hidden rounded-xl border border-border bg-surface transition group-hover:border-white/25">
                <LivePreview href={t.href} title={t.title} />
              </div>
              <h3 className="font-display mt-5 text-xl font-semibold text-white">
                {t.title}
              </h3>
              <p className="mt-2 max-w-md leading-relaxed text-muted">
                {t.description}
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-white underline decoration-accent decoration-2 underline-offset-4 transition group-hover:text-accent">
                Live-Demo öffnen
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-12 text-sm text-muted">
          Das sind Beispiele. Ihr Projekt bekommt natürlich sein eigenes Design.
        </p>
      </div>
    </section>
  );
}
