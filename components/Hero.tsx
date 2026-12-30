"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HeroMockup } from "./HeroMockup";

export function Hero() {
  const reduce = useReducedMotion();

  // Ein einziger Ablauf beim Laden: Elemente erscheinen nacheinander
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
  };
  const item = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-20 pt-28 sm:pt-32 md:pb-28 md:pt-40"
    >
      {/* Hintergrund wie bisher: warmer Glow und feines Raster */}
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-5 md:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1.5 text-xs font-semibold text-accent"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Verfügbar für neue Projekte
          </motion.div>

          <motion.h1 variants={item} className="font-display tracking-tight">
            <span className="block text-5xl font-bold leading-[1.02] text-accent sm:text-6xl xl:text-7xl">
              Axeon Studio
            </span>
            <span className="mt-4 block max-w-lg text-2xl font-semibold leading-snug text-balance text-white sm:text-3xl">
              Websites und Logos für kleine Unternehmen.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-lg text-lg leading-relaxed text-muted"
          >
            Ich bin Alperen Meseli, Webentwickler und Designer in Dornbirn. Sie
            sprechen direkt mit mir – von der ersten Idee bis zur fertigen,
            gehosteten Seite.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-black transition hover:brightness-110"
            >
              Projekt anfragen
            </a>
            <a
              href="#templates"
              className="text-sm font-semibold text-white underline decoration-white/30 decoration-2 underline-offset-4 transition hover:decoration-accent"
            >
              Demos ansehen
            </a>
          </motion.div>

          <motion.p variants={item} className="mt-8 text-sm text-muted">
            Antwort in der Regel innerhalb von 24 Stunden.
          </motion.p>
        </motion.div>

        <HeroMockup />
      </div>

      {/* Weicher Übergang nach unten */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#050505]" />
    </section>
  );
}
