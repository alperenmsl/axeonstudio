"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const INTERVAL = 5; // Sekunden pro Demo

type Demo = {
  id: string;
  label: string;
  url: string;
  src: string;
  href: string;
  note: string;
};

const demos: Demo[] = [
  {
    id: "barbershop",
    label: "Barbershop",
    url: "www.beispiel-barbershop.at",
    src: "/images/templates/barbershop-01.png",
    href: "/demo/barbershop",
    note: "Terminbuchung, Preisliste und Galerie",
  },
  {
    id: "restaurant",
    label: "Restaurant",
    url: "www.beispiel-restaurant.at",
    src: "/images/templates/restaurant-01.png",
    href: "/demo/restaurant",
    note: "Speisekarte, Reservierung und Live-Anpassung",
  },
];

export function HeroMockup() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const demo = demos[active];

  return (
    <div
      className="w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Fortschrittsbalken: Wenn er voll ist, wechselt die Demo.
          Beim Darüberfahren pausiert er. */}
      <style>{`
        @keyframes axeon-progress { from { width: 0%; } to { width: 100%; } }
      `}</style>

      <div
        role="tablist"
        aria-label="Beispiel-Demos"
        className="mb-4 flex gap-1"
      >
        {demos.map((d, i) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              i === active
                ? "bg-white text-black"
                : "text-muted hover:text-white"
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      <Link
        href={demo.href}
        aria-label={`Live-Demo öffnen: ${demo.label}`}
        className="block overflow-hidden rounded-xl border border-border bg-surface"
      >
        {/* Fensterleiste mit den drei Punkten (nur Deko, ohne Funktion) */}
        <div className="relative flex h-10 items-center gap-3 border-b border-border bg-surface-elevated px-4">
          <div aria-hidden className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex h-6 min-w-0 flex-1 items-center rounded-md bg-black/40 px-3 text-xs text-muted">
            <span className="truncate">{demo.url}</span>
          </div>

          <span
            key={active}
            aria-hidden
            onAnimationEnd={() => setActive((i) => (i + 1) % demos.length)}
            className="absolute bottom-0 left-0 h-[2px] bg-accent"
            style={{
              animation: `axeon-progress ${INTERVAL}s linear forwards`,
              animationPlayState: paused ? "paused" : "running",
            }}
          />
        </div>

        <div className="relative aspect-[16/10] bg-[#0c0b0a]">
          <AnimatePresence initial={false}>
            <motion.div
              key={demo.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.6 }}
              className="absolute inset-0"
            >
              <Image
                src={demo.src}
                alt={`Vorschau der Demo-Seite: ${demo.label}`}
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                priority={active === 0}
                className="object-contain object-top"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </Link>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="text-sm text-muted">{demo.note}</p>
        <Link
          href={demo.href}
          className="text-sm font-semibold text-white underline decoration-accent decoration-2 underline-offset-4 transition hover:text-accent"
        >
          Live-Demo öffnen
        </Link>
      </div>
    </div>
  );
}
