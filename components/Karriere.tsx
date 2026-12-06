"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  ChevronDown,
  GraduationCap,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { ApplicationForm, type Kind } from "@/components/ApplicationForm";
import { jobs, process, theses, type JobType } from "@/lib/karriere";

type Tab = "jobs" | "initiativ" | "abschluss";

const tabs: { id: Tab; label: string; icon: typeof Briefcase }[] = [
  { id: "jobs", label: "Offene Stellen", icon: Briefcase },
  { id: "initiativ", label: "Initiativbewerbung", icon: Sparkles },
  { id: "abschluss", label: "Diplomarbeiten (HTL)", icon: GraduationCap },
];

export function Karriere() {
  const [tab, setTab] = useState<Tab>("jobs");
  const [open, setOpen] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<JobType | "Alle">("Alle");
  const [fieldFilter, setFieldFilter] = useState<string>("Alle");

  // Formular
  const [kind, setKind] = useState<Kind>("Initiativbewerbung");
  const [ref, setRef] = useState("");

  const apply = (k: Kind, r = "") => {
    setKind(k);
    setRef(r);
    document
      .getElementById("bewerbung")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const types = useMemo(
    () =>
      ["Alle", ...Array.from(new Set(jobs.map((j) => j.type)))] as (
        | JobType
        | "Alle"
      )[],
    [],
  );
  const fields = useMemo(
    () => ["Alle", ...Array.from(new Set(theses.map((t) => t.field)))],
    [],
  );
  const shownJobs = jobs.filter(
    (j) => typeFilter === "Alle" || j.type === typeFilter,
  );
  const shownTheses = theses.filter(
    (t) => fieldFilter === "Alle" || t.field === fieldFilter,
  );

  const chip = (active: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
      active
        ? "border-accent bg-accent text-black"
        : "border-border text-muted hover:border-accent/60 hover:text-white"
    }`;

  return (
    <main className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-5 md:px-8">
        <Link
          href="/"
          className="text-sm text-muted transition hover:text-accent"
        >
          ← Zurück zur Startseite
        </Link>

        <header className="mt-6 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Karriere
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold text-white sm:text-5xl">
            Arbeite an echten <span className="text-accent">Webprojekten</span>.
          </h1>
          <p className="mt-5 text-lg text-muted">
            Bei Axeon Studio arbeitest du direkt mit dem Inhaber, an echten
            Kundenprojekten und mit modernen Technologien. Ideal auch für
            HTL-Schüler: Praktikum, Diplomarbeit oder Projektpartnerschaft.
          </p>
        </header>

        {/* Ablauf */}
        <ol className="mt-10 grid gap-4 sm:grid-cols-3">
          {process.map((s, i) => (
            <li
              key={s.title}
              className="rounded-2xl border border-border bg-surface/60 p-5"
            >
              <span className="text-xs font-bold text-accent">0{i + 1}</span>
              <h3 className="font-display mt-1 font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>

        {/* Tabs */}
        <div
          role="tablist"
          className="mt-14 flex flex-wrap gap-2 border-b border-border pb-4"
        >
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                tab === id
                  ? "bg-accent text-black"
                  : "border border-border text-muted hover:text-white"
              }`}
            >
              <Icon size={15} /> {label}
              {id === "jobs" && (
                <span className="rounded-full bg-black/25 px-1.5 text-[0.65rem]">
                  {jobs.length}
                </span>
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-8"
          >
            {/* OFFENE STELLEN */}
            {tab === "jobs" && (
              <div>
                {jobs.length > 1 && (
                  <div className="mb-5 flex flex-wrap gap-2">
                    {types.map((t) => (
                      <button
                        key={t}
                        onClick={() => setTypeFilter(t)}
                        className={chip(typeFilter === t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                )}
                {shownJobs.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-border p-10 text-center">
                    <p className="font-display text-lg font-semibold text-white">
                      Aktuell keine offenen Stellen
                    </p>
                    <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                      Das heißt nicht, dass wir dich nicht kennenlernen wollen.
                      Bewirb dich initiativ!
                    </p>
                    <button
                      onClick={() => apply("Initiativbewerbung")}
                      className="mt-5 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-black"
                    >
                      Initiativ bewerben
                    </button>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {shownJobs.map((j) => {
                      const isOpen = open === j.id;
                      return (
                        <li
                          key={j.id}
                          className="overflow-hidden rounded-2xl border border-border bg-surface/60"
                        >
                          <button
                            onClick={() => setOpen(isOpen ? null : j.id)}
                            aria-expanded={isOpen}
                            className="flex w-full items-start justify-between gap-4 p-5 text-left"
                          >
                            <div>
                              <span className="rounded-full border border-accent/40 px-2.5 py-0.5 text-[0.7rem] font-semibold text-accent">
                                {j.type}
                              </span>
                              <h3 className="font-display mt-2 text-lg font-semibold text-white">
                                {j.title}
                              </h3>
                              <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                                <span className="inline-flex items-center gap-1">
                                  <MapPin size={12} /> {j.location}
                                </span>
                                {j.hours && <span>{j.hours}</span>}
                              </p>
                              <p className="mt-3 text-sm text-muted">
                                {j.summary}
                              </p>
                            </div>
                            <ChevronDown
                              size={20}
                              className={`mt-1 shrink-0 text-muted transition ${isOpen ? "rotate-180" : ""}`}
                            />
                          </button>
                          {isOpen && (
                            <div className="grid gap-6 border-t border-border p-5 sm:grid-cols-3">
                              {(
                                [
                                  ["Aufgaben", j.tasks],
                                  ["Das bringst du mit", j.requirements],
                                  ["Das bieten wir", j.offer],
                                ] as const
                              ).map(([h, list]) => (
                                <div key={h}>
                                  <h4 className="text-xs font-semibold uppercase tracking-wider text-accent">
                                    {h}
                                  </h4>
                                  <ul className="mt-2 space-y-1.5 text-sm text-muted">
                                    {list.map((x) => (
                                      <li key={x}>– {x}</li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                              <div className="sm:col-span-3">
                                <button
                                  onClick={() =>
                                    apply("Initiativbewerbung", j.title)
                                  }
                                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-black"
                                >
                                  <Send size={14} /> Jetzt bewerben
                                </button>
                              </div>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}

            {/* INITIATIV */}
            {tab === "initiativ" && (
              <div className="rounded-2xl border border-border bg-surface/60 p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-white">
                  Keine passende Stelle dabei?
                </h2>
                <p className="mt-3 max-w-2xl text-muted">
                  Stell dich kurz vor: Was kannst du, was interessiert dich und
                  wie stellst du dir die Zusammenarbeit vor? Ob Webentwicklung,
                  Design, Marketing oder Content – wir melden uns, sobald es
                  passt.
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {[
                    "Webentwicklung",
                    "UI/UX Design",
                    "Logo & Branding",
                    "Marketing",
                    "App-Entwicklung",
                  ].map((x) => (
                    <li
                      key={x}
                      className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                    >
                      {x}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => apply("Initiativbewerbung")}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-black"
                >
                  <Send size={14} /> Initiativ bewerben
                </button>
              </div>
            )}

            {/* DIPLOMARBEITEN */}
            {tab === "abschluss" && (
              <div>
                <p className="mb-5 max-w-2xl text-muted">
                  Themenvorschläge für Diplom- und Abschlussarbeiten an HTLs. Du
                  arbeitest an einer realen Fragestellung, bekommst fachliche
                  Betreuung und profitierst von echtem Praxisbezug. Die
                  Abstimmung mit deiner Schule übernehmen wir gemeinsam.
                </p>
                <div className="mb-5 flex flex-wrap gap-2">
                  {fields.map((x) => (
                    <button
                      key={x}
                      onClick={() => setFieldFilter(x)}
                      className={chip(fieldFilter === x)}
                    >
                      {x}
                    </button>
                  ))}
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {shownTheses.map((t) => (
                    <article
                      key={t.id}
                      className="flex flex-col rounded-2xl border border-border bg-surface/60 p-5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="rounded-full border border-accent/40 px-2.5 py-0.5 font-semibold text-accent">
                          {t.field}
                        </span>
                        <span className="text-muted">{t.team}</span>
                      </div>
                      <h3 className="font-display mt-3 text-lg font-semibold text-white">
                        {t.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted">{t.summary}</p>
                      <ul className="mt-3 space-y-1 text-sm text-muted">
                        {t.goals.map((g) => (
                          <li key={g}>– {g}</li>
                        ))}
                      </ul>
                      {t.tech.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {t.tech.map((x) => (
                            <li
                              key={x}
                              className="rounded-full border border-border px-2.5 py-0.5 text-[0.7rem] text-muted"
                            >
                              {x}
                            </li>
                          ))}
                        </ul>
                      )}
                      <button
                        onClick={() => apply("Diplomarbeit", t.title)}
                        className="mt-5 inline-flex items-center gap-2 self-start rounded-full border border-accent px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent hover:text-black"
                      >
                        Dafür interessieren <Send size={13} />
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* BEWERBUNGSFORMULAR */}
        <section
          id="bewerbung"
          className="mt-20 scroll-mt-24 rounded-3xl border border-border bg-surface/60 p-6 sm:p-10"
        >
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
            Jetzt bewerben
          </h2>
          <p className="mt-2 text-sm text-muted">
            Fülle das Formular aus und lade Anschreiben und Lebenslauf als PDF
            hoch. Wir melden uns persönlich bei dir.
          </p>
          <ApplicationForm
            kind={kind}
            setKind={setKind}
            reference={ref}
            setReference={setRef}
          />
        </section>
      </div>
    </main>
  );
}
