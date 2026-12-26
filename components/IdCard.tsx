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

// Balkenmuster für den Barcode (rein dekorativ)
const BARS = [
  2, 1, 3, 1, 2, 2, 1, 3, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 2, 3, 1, 2, 1, 3, 2,
  1, 1, 2, 3, 1, 2,
];

function Barcode() {
  let x = 0;
  const rects = BARS.map((w, i) => {
    const el =
      i % 2 === 0 ? <rect key={i} x={x} y={0} width={w} height={26} /> : null;
    x += w + 1;
    return el;
  });
  return (
    <svg
      viewBox={`0 0 ${x} 26`}
      className="h-7 w-28 fill-white/70"
      aria-hidden
      preserveAspectRatio="none"
    >
      {rects}
    </svg>
  );
}

export function IdCard() {
  const reduce = useReducedMotion();

  // Maus-Position (0–1) für Neigung und Glanz
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 140, damping: 18 });
  const sy = useSpring(my, { stiffness: 140, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-9, 9]);
  const rotateX = useTransform(sy, [0, 1], [7, -7]);
  const px = useTransform(sx, (v) => v * 100);
  const py = useTransform(sy, (v) => v * 100);
  const shine = useMotionTemplate`radial-gradient(360px circle at ${px}% ${py}%, rgba(255,255,255,0.18), rgba(255,189,57,0.08) 35%, transparent 60%)`;

  return (
    <div className="mx-auto w-full max-w-[340px]" style={{ perspective: 1200 }}>
      {/* Pendel-Schwung: Der Ausweis hängt am Band */}
      <motion.div
        initial={reduce ? false : { rotate: -7 }}
        whileInView={reduce ? undefined : { rotate: [-7, 4, -2.5, 1.2, 0] }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 2.4, ease: "easeOut" }}
        style={{ transformOrigin: "50% 0%" }}
        className="relative pt-24"
      >
        {/* Umhängeband */}
        <div
          aria-hidden
          className="absolute left-1/2 top-0 h-[100px] w-7 -translate-x-1/2"
          style={{
            background:
              "linear-gradient(90deg,#c99a2e 0 2px,#151515 2px calc(100% - 2px),#c99a2e calc(100% - 2px))",
          }}
        />
        {/* Metall-Clip */}
        <div
          aria-hidden
          className="absolute left-1/2 top-[86px] z-20 h-8 w-11 -translate-x-1/2 rounded-md border border-white/20 bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-600 shadow-lg"
        >
          <div className="mx-auto mt-2 h-3 w-5 rounded-sm bg-black/60" />
        </div>

        {/* Karte (neigt sich zur Maus) */}
        <motion.div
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
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111] shadow-2xl shadow-black/70"
        >
          {/* Goldene Kopfleiste */}
          <div className="h-1.5 bg-gradient-to-r from-accent/40 via-accent to-accent/40" />

          {/* Kopfzeile (unter dem Clip) */}
          <div className="flex items-center justify-between px-5 pb-3 pt-9">
            <span className="text-[0.7rem] font-bold tracking-[0.4em] text-white">
              AXEON
            </span>
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-muted">
              Mitarbeiterausweis
            </span>
          </div>

          {/* Foto */}
          <div className="relative mx-5 aspect-[4/4.3] overflow-hidden rounded-xl border border-white/10 bg-black">
            <Image
              src="/images/Slpi.jpg"
              alt={`${site.owner}, Inhaber von ${site.fullName}`}
              fill
              sizes="340px"
              className="object-cover"
              style={{ objectPosition: "50% 30%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>

          {/* Name & Rolle */}
          <div className="px-5 pt-5">
            <h3 className="font-display text-2xl font-bold leading-tight text-white">
              {site.owner}
            </h3>
            <p className="mt-1 text-sm text-accent">
              Inhaber · Web Entwickler &amp; Designer
            </p>
          </div>

          {/* Angaben */}
          <dl className="mx-5 mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/10 pt-4 text-xs">
            <div>
              <dt className="uppercase tracking-[0.18em] text-muted">
                Standort
              </dt>
              <dd className="mt-0.5 font-medium text-white">
                {site.legal.city}, Österreich
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.18em] text-muted">Status</dt>
              <dd className="mt-0.5 flex items-center gap-1.5 font-medium text-white">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Verfügbar
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.18em] text-muted">
                Kontakt
              </dt>
              <dd className="mt-0.5 truncate font-medium text-white">
                {site.email}
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.18em] text-muted">ID</dt>
              <dd className="mt-0.5 font-medium text-white">AX-001</dd>
            </div>
          </dl>

          {/* Fußzeile: Chip + Barcode */}
          <div className="mt-5 flex items-center justify-between border-t border-white/10 bg-black/30 px-5 py-4">
            <div
              aria-hidden
              className="grid h-7 w-9 grid-cols-3 gap-px overflow-hidden rounded-md bg-gradient-to-br from-accent to-yellow-700 p-1"
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="rounded-[1px] bg-black/25" />
              ))}
            </div>
            <Barcode />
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
      </motion.div>
    </div>
  );
}
