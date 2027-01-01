"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { site } from "@/lib/content";

/**
 * QR-Code für https://axeonstudio.com (fest eingebettet, keine Bibliothek nötig).
 * Ändert sich die Adresse, muss der Code neu erzeugt werden.
 */
const QR_SIZE = 25;
const QR_PATH =
  "M0 0h7v1h-7zM8 0h2v1h-2zM14 0h1v1h-1zM18 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h1v1h-1zM13 1h2v1h-2zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h1v1h-1zM11 2h1v1h-1zM13 2h3v1h-3zM18 2h1v1h-1zM20 2h3v1h-3zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM10 3h4v1h-4zM16 3h1v1h-1zM18 3h1v1h-1zM20 3h3v1h-3zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h1v1h-1zM11 4h4v1h-4zM16 4h1v1h-1zM18 4h1v1h-1zM20 4h3v1h-3zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM11 5h4v1h-4zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h7v1h-7zM9 7h1v1h-1zM11 7h3v1h-3zM16 7h1v1h-1zM0 8h1v1h-1zM3 8h7v1h-7zM15 8h1v1h-1zM17 8h1v1h-1zM20 8h1v1h-1zM22 8h3v1h-3zM3 9h1v1h-1zM8 9h4v1h-4zM13 9h3v1h-3zM17 9h1v1h-1zM19 9h5v1h-5zM0 10h1v1h-1zM5 10h3v1h-3zM9 10h5v1h-5zM15 10h1v1h-1zM17 10h1v1h-1zM19 10h3v1h-3zM24 10h1v1h-1zM0 11h1v1h-1zM2 11h1v1h-1zM4 11h1v1h-1zM8 11h1v1h-1zM10 11h1v1h-1zM12 11h1v1h-1zM17 11h2v1h-2zM21 11h4v1h-4zM2 12h1v1h-1zM4 12h1v1h-1zM6 12h2v1h-2zM9 12h1v1h-1zM11 12h1v1h-1zM15 12h1v1h-1zM18 12h2v1h-2zM24 12h1v1h-1zM0 13h6v1h-6zM8 13h3v1h-3zM12 13h5v1h-5zM20 13h1v1h-1zM23 13h1v1h-1zM0 14h4v1h-4zM6 14h3v1h-3zM10 14h1v1h-1zM15 14h1v1h-1zM17 14h2v1h-2zM20 14h5v1h-5zM0 15h1v1h-1zM3 15h1v1h-1zM5 15h1v1h-1zM7 15h2v1h-2zM12 15h1v1h-1zM15 15h5v1h-5zM21 15h2v1h-2zM24 15h1v1h-1zM0 16h1v1h-1zM3 16h4v1h-4zM8 16h2v1h-2zM11 16h3v1h-3zM15 16h6v1h-6zM22 16h2v1h-2zM8 17h1v1h-1zM10 17h2v1h-2zM13 17h1v1h-1zM15 17h2v1h-2zM20 17h1v1h-1zM22 17h2v1h-2zM0 18h7v1h-7zM8 18h1v1h-1zM10 18h1v1h-1zM12 18h1v1h-1zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM24 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h4v1h-4zM13 19h1v1h-1zM15 19h2v1h-2zM20 19h1v1h-1zM23 19h1v1h-1zM0 20h1v1h-1zM2 20h3v1h-3zM6 20h1v1h-1zM8 20h1v1h-1zM10 20h3v1h-3zM14 20h7v1h-7zM23 20h2v1h-2zM0 21h1v1h-1zM2 21h3v1h-3zM6 21h1v1h-1zM8 21h2v1h-2zM12 21h3v1h-3zM17 21h2v1h-2zM23 21h2v1h-2zM0 22h1v1h-1zM2 22h3v1h-3zM6 22h1v1h-1zM9 22h4v1h-4zM16 22h2v1h-2zM20 22h5v1h-5zM0 23h1v1h-1zM6 23h1v1h-1zM10 23h3v1h-3zM14 23h1v1h-1zM19 23h2v1h-2zM22 23h3v1h-3zM0 24h7v1h-7zM8 24h7v1h-7zM16 24h1v1h-1zM21 24h1v1h-1zM24 24h1v1h-1z";

// Alle Größen sind in cqw (Prozent der Kartenbreite) angegeben,
// dadurch skaliert die ganze Karte wie ein echtes Kartenformat.

function Field({
  n,
  label,
  children,
}: {
  n: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline gap-[1.4cqw] leading-none">
      <span className="w-[2.6cqw] shrink-0 text-[1.9cqw] font-semibold text-accent">
        {n}.
      </span>
      <div className="min-w-0">
        <p className="text-[1.6cqw] uppercase tracking-[0.14em] text-white/45">
          {label}
        </p>
        <div className="mt-[0.5cqw] truncate text-[3cqw] font-semibold text-white">
          {children}
        </div>
      </div>
    </div>
  );
}

export function IdCard() {
  const reduce = useReducedMotion();

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 140, damping: 18 });
  const sy = useSpring(my, { stiffness: 140, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-10, 10]);
  const rotateX = useTransform(sy, [0, 1], [8, -8]);
  const px = useTransform(sx, (v) => v * 100);
  const py = useTransform(sy, (v) => v * 100);
  const shine = useMotionTemplate`radial-gradient(60% 90% at ${px}% ${py}%, rgba(255,255,255,0.2), rgba(255,189,57,0.1) 38%, transparent 65%)`;

  const [lastName, firstName] = site.owner.split(" ");

  return (
    <div
      className="mx-auto w-full max-w-[460px]"
      style={{ containerType: "inline-size", perspective: 1200 }}
    >
      <motion.div
        role="img"
        aria-label={`Ausweis: ${firstName} ${lastName}, Inhaber von ${site.fullName}`}
        onMouseMove={(e) => {
          if (reduce) return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onMouseLeave={() => {
          mx.set(0.5);
          my.set(0.5);
        }}
        style={
          reduce
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="relative aspect-[85.6/54] overflow-hidden rounded-[3.4cqw] border border-white/15 shadow-2xl shadow-black/70"
      >
        {/* Kartenfläche */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 0% 0%, rgba(255,189,57,0.16), transparent 55%), linear-gradient(135deg, #1a1a1a, #0d0d0d)",
          }}
        />

        {/* Kopfzeile */}
        <div className="absolute inset-x-[4.5cqw] top-[3cqw] flex items-center justify-between">
          <span className="text-[2.4cqw] font-bold tracking-[0.42em] text-white">
            AXEON
          </span>
          <span className="text-[1.8cqw] font-semibold uppercase tracking-[0.2em] text-white/55">
            Web &amp; Design · AT
          </span>
        </div>
        <div
          aria-hidden
          className="absolute inset-x-[4.5cqw] top-[7.4cqw] h-px bg-gradient-to-r from-accent/80 via-accent/30 to-transparent"
        />

        {/* Inhalt */}
        <div className="absolute inset-x-[4.5cqw] bottom-[18.5cqw] top-[10cqw] grid grid-cols-[30%_1fr] gap-[4cqw]">
          {/* Foto */}
          <div className="relative overflow-hidden rounded-[1.4cqw] border border-white/15 bg-black">
            <Image
              src="/images/meselialperen.jpg"
              alt=""
              fill
              sizes="140px"
              className="object-cover"
              style={{ objectPosition: "50% 20%" }}
            />
          </div>

          {/* Angaben */}
          <div className="flex min-w-0 flex-col justify-between">
            <Field n="1" label="Nachname">
              {lastName}
            </Field>
            <Field n="2" label="Vorname">
              {firstName}
            </Field>
            <Field n="3" label="Standort">
              {site.legal.city}, AT
            </Field>
            <Field n="4" label="Funktion">
              Inhaber · Webentwickler
            </Field>

            <div className="flex items-center gap-[1.4cqw]">
              <span className="w-[2.6cqw] shrink-0 text-[1.9cqw] font-semibold text-accent">
                5.
              </span>
              <ul className="flex flex-wrap gap-[1cqw]">
                {["Web", "Logo", "App", "Hosting"].map((c) => (
                  <li
                    key={c}
                    className="rounded-full border border-accent/40 px-[1.7cqw] py-[0.5cqw] text-[1.7cqw] font-semibold text-accent"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* QR-Streifen ganz unten */}
        <div className="absolute inset-x-0 bottom-0 flex h-[15cqw] items-center justify-between border-t border-white/10 bg-black/45 px-[4.5cqw]">
          <div className="flex items-center gap-[3cqw]">
            <div
              aria-hidden
              className="grid h-[5.4cqw] w-[7.4cqw] grid-cols-3 gap-px overflow-hidden rounded-[0.9cqw] bg-gradient-to-br from-accent to-yellow-700 p-[0.7cqw] opacity-90"
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="rounded-[0.3cqw] bg-black/25" />
              ))}
            </div>
            <div className="leading-none">
              <p className="text-[2.7cqw] font-semibold text-white">
                {site.website}
              </p>
              <p className="mt-[0.9cqw] text-[1.7cqw] uppercase tracking-[0.14em] text-white/45">
                Scannen &amp; Website öffnen
              </p>
            </div>
          </div>

          <a
            href={site.websiteUrl}
            aria-label={`QR-Code: ${site.website} öffnen`}
            className="block h-[11.5cqw] w-[11.5cqw] shrink-0 rounded-[1cqw] bg-white p-[0.9cqw]"
          >
            <svg
              viewBox={`-2 -2 ${QR_SIZE + 4} ${QR_SIZE + 4}`}
              shapeRendering="crispEdges"
              className="h-full w-full"
              aria-hidden
            >
              <path d={QR_PATH} fill="#000" />
            </svg>
          </a>
        </div>

        {/* Glanz, folgt der Maus */}
        {!reduce && (
          <motion.div
            aria-hidden
            style={{ background: shine }}
            className="pointer-events-none absolute inset-0 mix-blend-soft-light"
          />
        )}
      </motion.div>
    </div>
  );
}
