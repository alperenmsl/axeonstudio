"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  accents,
  hours,
  menu,
  restaurant,
  reviews,
  type Tag,
} from "@/lib/demo/restaurant";

const euro = (n: number) => n.toFixed(2).replace(".", ",") + " €";
const fmt = (h: number) => {
  const hh = Math.floor(h % 24);
  const mm = Math.round((h % 1) * 60);
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
};

export default function RestaurantDemo() {
  // --- Anpassung (Customizer) ---
  const [accent, setAccent] = useState(accents[0].value);
  const [name, setName] = useState(restaurant.name);
  const [serif, setSerif] = useState(true);
  const [dark, setDark] = useState(true);
  const [panel, setPanel] = useState(true);
  const [embedded, setEmbedded] = useState(false); // true, wenn als Vorschau in einem iframe geladen
  useEffect(() => {
    if (window.self !== window.top) setEmbedded(true);
  }, []);

  // --- Öffnungsstatus ---
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  const today = now ? hours[now.getDay()] : null;
  const isOpen =
    !!now &&
    !!today &&
    today.open !== today.close &&
    now.getHours() + now.getMinutes() / 60 >= today.open &&
    now.getHours() + now.getMinutes() / 60 < today.close;

  // --- Speisekarte ---
  const cats = Object.keys(menu);
  const [cat, setCat] = useState(cats[0]);
  const [filter, setFilter] = useState<Tag | null>(null);
  const dishes = useMemo(
    () => menu[cat].filter((d) => !filter || d.tags?.includes(filter)),
    [cat, filter],
  );

  // --- Reservierung ---
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [guest, setGuest] = useState({ n: "", p: "" });
  const [done, setDone] = useState(false);
  const slots = [
    "12:00",
    "12:30",
    "13:00",
    "18:00",
    "18:30",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
  ];
  const disabled = ["19:00", "20:00"]; // simuliert "ausgebucht"
  const canBook = date && slot && guest.n.trim() && guest.p.trim();

  const c = dark
    ? {
        bg: "#0d0c0b",
        card: "#161412",
        text: "#f4efe6",
        mute: "#a8a094",
        line: "rgba(255,255,255,.09)",
      }
    : {
        bg: "#faf7f2",
        card: "#ffffff",
        text: "#1c1917",
        mute: "#6b645b",
        line: "rgba(0,0,0,.1)",
      };

  const style = {
    "--a": accent,
    background: c.bg,
    color: c.text,
    fontFamily: "var(--font-inter, system-ui, sans-serif)",
  } as React.CSSProperties;
  const head = {
    fontFamily: serif
      ? "var(--font-playfair, Georgia, serif)"
      : "var(--font-inter, system-ui, sans-serif)",
  };
  const card = { background: c.card, border: `1px solid ${c.line}` };
  const eyebrow = "text-[11px] font-semibold uppercase tracking-[.25em]";

  return (
    <div
      style={style}
      className="min-h-screen scroll-smooth transition-colors duration-500"
    >
      {/* Demo-Banner */}
      <div
        className="flex items-center justify-between gap-4 px-5 py-2 text-xs"
        style={{ background: "#e0a84a", color: "#111" }}
      >
        <span>
          Dies ist eine Demo-Vorlage von <b>Axeon Studio</b> – alle Inhalte sind
          Beispiele.
        </span>
        <Link href="/#contact" className="font-bold underline">
          Projekt anfragen →
        </Link>
      </div>

      {/* Navigation */}
      <header
        className="sticky top-0 z-30 backdrop-blur"
        style={{ background: c.bg + "e6", borderBottom: `1px solid ${c.line}` }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="text-xl font-bold" style={head}>
            {name}
          </a>
          <nav
            className="hidden gap-8 text-sm md:flex"
            style={{ color: c.mute }}
          >
            <a href="#speisekarte">Speisekarte</a>
            <a href="#galerie">Atmosphäre</a>
            <a href="#stimmen">Stimmen</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
          <a
            href="#reservieren"
            className="rounded-full px-5 py-2 text-sm font-semibold text-black"
            style={{ background: "var(--a)" }}
          >
            Tisch reservieren
          </a>
        </div>
      </header>

      {/* Hero */}
      <section
        id="top"
        className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28"
      >
        <div>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className={eyebrow} style={{ color: "var(--a)" }}>
              Italienische Küche · {restaurant.city}
            </span>
            {now && (
              <span
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
                style={card}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: isOpen ? "#34d399" : "#ef4444" }}
                />
                {isOpen
                  ? `Jetzt geöffnet · bis ${fmt(today.close)}`
                  : "Gerade geschlossen"}
              </span>
            )}
          </div>
          <h1
            className="text-5xl font-bold leading-[1.05] md:text-6xl"
            style={head}
          >
            {restaurant.tagline.split(" ").slice(0, -1).join(" ")}{" "}
            <span style={{ color: "var(--a)" }}>
              {restaurant.tagline.split(" ").slice(-1)}
            </span>
          </h1>
          <p className="mt-6 max-w-md text-lg" style={{ color: c.mute }}>
            {restaurant.sub}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#reservieren"
              className="rounded-full px-7 py-3 font-semibold text-black"
              style={{ background: "var(--a)" }}
            >
              Jetzt reservieren
            </a>
            <a
              href="#speisekarte"
              className="rounded-full px-7 py-3 font-semibold"
              style={{ border: `1px solid ${c.line}` }}
            >
              Speisekarte
            </a>
          </div>
          <div className="mt-10 flex gap-10">
            {[
              ["4,8 ★", "Bewertung"],
              ["1998", "Familienbetrieb"],
              ["Di–So", "geöffnet"],
            ].map(([a, b]) => (
              <div key={b}>
                <div className="text-2xl font-bold" style={head}>
                  {a}
                </div>
                <div className="text-xs" style={{ color: c.mute }}>
                  {b}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div
          className="relative aspect-[4/5] overflow-hidden rounded-3xl"
          style={{
            ...card,
            background: `radial-gradient(circle at 30% 20%, ${accent}55, transparent 55%), linear-gradient(160deg, ${c.card}, ${c.bg})`,
          }}
        >
          <div className="absolute inset-0 grid place-items-center text-8xl">
            🍝
          </div>
          <span
            className="absolute bottom-4 left-4 rounded-full px-3 py-1 text-xs"
            style={{ background: c.bg + "cc", color: c.mute }}
          >
            Platzhalter – hier kommt dein Foto hin
          </span>
        </div>
      </section>

      {/* Speisekarte */}
      <section id="speisekarte" className="mx-auto max-w-4xl px-5 py-20">
        <p className={eyebrow} style={{ color: "var(--a)" }}>
          Speisekarte
        </p>
        <h2 className="mt-3 text-4xl font-bold" style={head}>
          Frisch, saisonal, ehrlich.
        </h2>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {cats.map((k) => (
              <button
                key={k}
                onClick={() => setCat(k)}
                className="rounded-full px-4 py-2 text-sm font-semibold transition"
                style={
                  k === cat
                    ? { background: "var(--a)", color: "#000" }
                    : { border: `1px solid ${c.line}`, color: c.mute }
                }
              >
                {k}
              </button>
            ))}
          </div>
          <div className="flex gap-2 text-xs">
            {(["vegetarisch", "vegan", "glutenfrei"] as Tag[]).map((t) => (
              <button
                key={t}
                onClick={() => setFilter(filter === t ? null : t)}
                className="rounded-full px-3 py-1.5 capitalize"
                style={
                  filter === t
                    ? { background: c.text, color: c.bg }
                    : { border: `1px solid ${c.line}`, color: c.mute }
                }
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 divide-y" style={{ borderColor: c.line }}>
          {dishes.length === 0 && (
            <p className="py-8" style={{ color: c.mute }}>
              Keine Gerichte in dieser Kategorie für den Filter.
            </p>
          )}
          {dishes.map((d) => (
            <div
              key={d.name}
              className="flex items-start justify-between gap-6 py-5"
              style={{ borderTop: `1px solid ${c.line}` }}
            >
              <div>
                <h3
                  className="flex items-center gap-3 text-xl font-semibold"
                  style={head}
                >
                  {d.name}
                  {d.signature && (
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black"
                      style={{ background: "var(--a)" }}
                    >
                      Signature
                    </span>
                  )}
                </h3>
                <p className="mt-1 max-w-lg text-sm" style={{ color: c.mute }}>
                  {d.desc}
                </p>
                {d.tags && (
                  <p
                    className="mt-2 text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--a)" }}
                  >
                    {d.tags.join(" · ")}
                  </p>
                )}
              </div>
              <div className="whitespace-nowrap text-lg font-semibold">
                {euro(d.price)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Galerie */}
      <section id="galerie" className="mx-auto max-w-6xl px-5 py-20">
        <p className={eyebrow} style={{ color: "var(--a)" }}>
          Atmosphäre
        </p>
        <h2 className="mt-3 text-4xl font-bold" style={head}>
          Ein Abend, den man nicht vergisst.
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {["🍷", "🍕", "🌅", "🥂", "🍰", "👨‍🍳", "🕯️", "🌿"].map((e, i) => (
            <div
              key={i}
              className={`grid place-items-center rounded-2xl text-5xl ${i === 0 || i === 5 ? "row-span-2 aspect-[3/4]" : "aspect-square"}`}
              style={{
                ...card,
                background: `linear-gradient(${120 + i * 25}deg, ${accent}33, ${c.card})`,
              }}
            >
              {e}
            </div>
          ))}
        </div>
      </section>

      {/* Reservierung */}
      <section id="reservieren" className="mx-auto max-w-3xl px-5 py-20">
        <p className={eyebrow} style={{ color: "var(--a)" }}>
          Reservierung
        </p>
        <h2 className="mt-3 text-4xl font-bold" style={head}>
          In unter einer Minute zum Tisch.
        </h2>
        <div className="mt-8 rounded-3xl p-6 md:p-8" style={card}>
          {done ? (
            <div className="py-8 text-center">
              <div className="text-5xl">✅</div>
              <h3 className="mt-4 text-2xl font-bold" style={head}>
                Reservierung eingegangen
              </h3>
              <p className="mt-2" style={{ color: c.mute }}>
                {guest.n}, wir erwarten {guests}{" "}
                {guests === 1 ? "Person" : "Personen"} am {date} um {slot} Uhr.
                <br />
                (Demo – es wurde nichts gesendet.)
              </p>
              <button
                onClick={() => {
                  setDone(false);
                  setSlot("");
                }}
                className="mt-6 rounded-full px-6 py-2 text-sm font-semibold"
                style={{ border: `1px solid ${c.line}` }}
              >
                Neue Reservierung
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <label className="block text-sm">
                  <span style={{ color: c.mute }}>Personen</span>
                  <div className="mt-2 flex items-center gap-4">
                    <button
                      onClick={() => setGuests(Math.max(1, guests - 1))}
                      className="h-10 w-10 rounded-full text-lg"
                      style={{ border: `1px solid ${c.line}` }}
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-xl font-bold">
                      {guests}
                    </span>
                    <button
                      onClick={() => setGuests(Math.min(12, guests + 1))}
                      className="h-10 w-10 rounded-full text-lg"
                      style={{ border: `1px solid ${c.line}` }}
                    >
                      +
                    </button>
                  </div>
                </label>
                <label className="block text-sm">
                  <span style={{ color: c.mute }}>Datum</span>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-2 w-full rounded-xl bg-transparent px-4 py-2.5"
                    style={{
                      border: `1px solid ${c.line}`,
                      colorScheme: dark ? "dark" : "light",
                    }}
                  />
                </label>
              </div>
              <div>
                <span className="text-sm" style={{ color: c.mute }}>
                  Uhrzeit
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {slots.map((s) => {
                    const off = disabled.includes(s);
                    return (
                      <button
                        key={s}
                        disabled={off}
                        onClick={() => setSlot(s)}
                        className="rounded-full px-4 py-2 text-sm font-semibold disabled:line-through disabled:opacity-35"
                        style={
                          slot === s
                            ? { background: "var(--a)", color: "#000" }
                            : { border: `1px solid ${c.line}` }
                        }
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  placeholder="Name"
                  value={guest.n}
                  onChange={(e) => setGuest({ ...guest, n: e.target.value })}
                  className="rounded-xl bg-transparent px-4 py-2.5"
                  style={{ border: `1px solid ${c.line}` }}
                />
                <input
                  placeholder="Telefon"
                  value={guest.p}
                  onChange={(e) => setGuest({ ...guest, p: e.target.value })}
                  className="rounded-xl bg-transparent px-4 py-2.5"
                  style={{ border: `1px solid ${c.line}` }}
                />
              </div>
              <button
                disabled={!canBook}
                onClick={() => setDone(true)}
                className="w-full rounded-full py-3.5 font-semibold text-black disabled:opacity-40"
                style={{ background: "var(--a)" }}
              >
                Verbindlich reservieren
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Stimmen */}
      <section id="stimmen" className="mx-auto max-w-6xl px-5 py-20">
        <p className={eyebrow} style={{ color: "var(--a)" }}>
          Stimmen
        </p>
        <h2 className="mt-3 text-4xl font-bold" style={head}>
          Das sagen unsere Gäste.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.who} className="rounded-2xl p-6" style={card}>
              <div style={{ color: "var(--a)" }}>{"★".repeat(r.stars)}</div>
              <blockquote className="mt-3" style={{ color: c.text }}>
                „{r.text}“
              </blockquote>
              <figcaption className="mt-4 text-sm" style={{ color: c.mute }}>
                {r.who}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Kontakt */}
      <section id="kontakt" className="mx-auto max-w-6xl px-5 pb-28 pt-10">
        <div className="grid gap-8 rounded-3xl p-8 md:grid-cols-2" style={card}>
          <div>
            <p className={eyebrow} style={{ color: "var(--a)" }}>
              Öffnungszeiten
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {[1, 2, 3, 4, 5, 6, 0].map((i) => (
                <li
                  key={i}
                  className="flex justify-between py-1.5"
                  style={{
                    borderBottom: `1px solid ${c.line}`,
                    fontWeight: now?.getDay() === i ? 700 : 400,
                  }}
                >
                  <span
                    style={{ color: now?.getDay() === i ? "var(--a)" : c.mute }}
                  >
                    {hours[i].day}
                  </span>
                  <span>
                    {hours[i].open === hours[i].close
                      ? "Ruhetag"
                      : `${fmt(hours[i].open)} – ${fmt(hours[i].close)}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-between">
            <div>
              <p className={eyebrow} style={{ color: "var(--a)" }}>
                Kontakt
              </p>
              <p className="mt-5" style={{ color: c.mute }}>
                {restaurant.address}
              </p>
              <p className="mt-2">{restaurant.phone}</p>
              <p className="mt-1" style={{ color: c.mute }}>
                {restaurant.email}
              </p>
            </div>
            <div
              className="mt-6 grid h-32 place-items-center rounded-2xl text-sm"
              style={{ border: `1px dashed ${c.line}`, color: c.mute }}
            >
              Google-Maps-Karte (Platzhalter)
            </div>
          </div>
        </div>
      </section>

      <footer
        className="px-5 py-8 text-center text-xs"
        style={{ borderTop: `1px solid ${c.line}`, color: c.mute }}
      >
        © {name} (Demo) · Website von{" "}
        <Link href="/" className="font-semibold" style={{ color: "var(--a)" }}>
          Axeon Studio
        </Link>
      </footer>

      {/* Live-Customizer (in der iframe-Vorschau ausgeblendet) */}
      {!embedded && (
        <div className="fixed bottom-5 right-5 z-40 w-[300px] max-w-[calc(100vw-2.5rem)]">
          {panel ? (
            <div
              className="rounded-2xl p-5 shadow-2xl backdrop-blur"
              style={{ ...card, background: c.card + "f2" }}
            >
              <div className="flex items-center justify-between">
                <b className="text-sm">Live anpassen</b>
                <button
                  onClick={() => setPanel(false)}
                  aria-label="Schließen"
                  style={{ color: c.mute }}
                >
                  ✕
                </button>
              </div>
              <p className="mt-1 text-xs" style={{ color: c.mute }}>
                So individuell wird deine Seite.
              </p>
              <label className="mt-4 block text-xs" style={{ color: c.mute }}>
                Restaurantname
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, 24))}
                  className="mt-1 w-full rounded-lg bg-transparent px-3 py-2 text-sm"
                  style={{ border: `1px solid ${c.line}`, color: c.text }}
                />
              </label>
              <div className="mt-4 text-xs" style={{ color: c.mute }}>
                Akzentfarbe
              </div>
              <div className="mt-2 flex gap-2">
                {accents.map((a) => (
                  <button
                    key={a.value}
                    title={a.name}
                    onClick={() => setAccent(a.value)}
                    className="h-7 w-7 rounded-full"
                    style={{
                      background: a.value,
                      outline:
                        accent === a.value ? `2px solid ${c.text}` : "none",
                      outlineOffset: 2,
                    }}
                  />
                ))}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-semibold">
                <button
                  onClick={() => setSerif(!serif)}
                  className="rounded-lg py-2"
                  style={{ border: `1px solid ${c.line}` }}
                >
                  Schrift: {serif ? "Serif" : "Modern"}
                </button>
                <button
                  onClick={() => setDark(!dark)}
                  className="rounded-lg py-2"
                  style={{ border: `1px solid ${c.line}` }}
                >
                  {dark ? "🌙 Dunkel" : "☀️ Hell"}
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setPanel(true)}
              className="ml-auto block rounded-full px-5 py-3 text-sm font-bold text-black shadow-xl"
              style={{ background: "var(--a)" }}
            >
              🎨 Anpassen
            </button>
          )}
        </div>
      )}
    </div>
  );
}
