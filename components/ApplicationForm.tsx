"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  FileText,
  GraduationCap,
  Minus,
  Plus,
  Send,
  Sparkles,
  UploadCloud,
  X,
} from "lucide-react";

export type Kind = "Initiativbewerbung" | "Diplomarbeit";

const MAX_BYTES = 2 * 1024 * 1024; // 2 MB je Datei

const EMAIL_RE = /^[^\s@<>()",;:\\]+@[^\s@<>()",;:\\]+\.[^\s@<>()",;:\\]{2,}$/;
const PHONE_RE = /^\+?\d{6,15}$/;

// Nur Ziffern, ein einzelnes + ganz am Anfang erlaubt
const cleanPhone = (v: string) =>
  (v.trimStart().startsWith("+") ? "+" : "") +
  v.replace(/\D/g, "").slice(0, 15);
// Namen: nur Buchstaben, Leerzeichen, Punkt, Bindestrich, Apostroph
const cleanName = (v: string) => v.replace(/[^\p{L}\p{M}' .-]/gu, "");
// Freitext: keine spitzen Klammern
const cleanText = (v: string) => v.replace(/[<>]/g, "");

const input =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-white placeholder:text-muted/60 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block text-xs font-medium text-muted ${className}`}>
      <span className="mb-1.5 block">{label}</span>
      {children}
    </label>
  );
}

function FileDrop({
  label,
  file,
  onChange,
}: {
  label: string;
  file: File | null;
  onChange: (f: File | null) => void;
}) {
  const [err, setErr] = useState("");
  const [drag, setDrag] = useState(false);
  const inp = useRef<HTMLInputElement>(null);

  const take = (f?: File) => {
    if (!f) return;
    const isPdf =
      f.name.toLowerCase().endsWith(".pdf") &&
      (f.type === "application/pdf" || f.type === "");
    if (!isPdf) return setErr("Nur PDF-Dateien sind erlaubt.");
    if (f.size > MAX_BYTES) return setErr("Die Datei ist größer als 2 MB.");
    setErr("");
    onChange(f);
  };

  return (
    <div>
      <span className="mb-1.5 block text-xs font-medium text-muted">
        {label}
      </span>
      {file ? (
        <div className="flex items-center gap-3 rounded-xl border border-accent/40 bg-accent/5 px-4 py-3">
          <FileText size={18} className="shrink-0 text-accent" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">
              {file.name}
            </p>
            <p className="text-[0.7rem] text-muted">
              {(file.size / 1024).toFixed(0)} KB · PDF
            </p>
          </div>
          <button
            type="button"
            aria-label="Datei entfernen"
            onClick={() => {
              onChange(null);
              if (inp.current) inp.current.value = "";
            }}
            className="rounded-full p-1 text-muted transition hover:text-white"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <label
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            take(e.dataTransfer.files?.[0]);
          }}
          className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed px-4 py-6 text-center transition focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20 ${
            drag
              ? "border-accent bg-accent/10"
              : "border-border hover:border-accent/60"
          }`}
        >
          <UploadCloud size={22} className="text-accent" />
          <span className="text-sm text-white">
            PDF hochladen oder hierher ziehen
          </span>
          <span className="text-[0.7rem] text-muted">Nur PDF · max. 2 MB</span>
          <input
            ref={inp}
            type="file"
            accept="application/pdf,.pdf"
            className="sr-only"
            onChange={(e) => {
              take(e.target.files?.[0]);
            }}
          />
        </label>
      )}
      {err && <p className="mt-1.5 text-xs text-red-400">{err}</p>}
    </div>
  );
}

type Props = {
  kind: Kind;
  setKind: (k: Kind) => void;
  reference: string;
  setReference: (r: string) => void;
};

export function ApplicationForm({
  kind,
  setKind,
  reference,
  setReference,
}: Props) {
  const [f, setF] = useState({
    first: "",
    last: "",
    email: "",
    phone: "",
    school: "",
    field: "",
    team: 1,
    ok: false,
    website: "",
  });
  const [cover, setCover] = useState<File | null>(null);
  const [cv, setCv] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle",
  );
  const [error, setError] = useState("");
  const [touched, setTouched] = useState({ email: false, phone: false });
  const started = useRef(0); // Zeitpunkt, an dem das Formular geöffnet wurde (Bot-Schutz)
  useEffect(() => {
    started.current = Date.now();
  }, []);

  const set = (k: keyof typeof f, v: string | number | boolean) =>
    setF((p) => ({ ...p, [k]: v }));
  const isThesis = kind === "Diplomarbeit";

  const valid =
    f.first.trim() &&
    f.last.trim() &&
    EMAIL_RE.test(f.email.trim()) &&
    PHONE_RE.test(f.phone) &&
    f.school.trim() &&
    (!isThesis || f.field.trim()) &&
    cover &&
    cv &&
    f.ok;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || status === "sending") return;
    setStatus("sending");
    setError("");
    const fd = new FormData();
    fd.append("kind", kind);
    fd.append("reference", reference);
    fd.append("first", f.first);
    fd.append("last", f.last);
    fd.append("email", f.email.trim());
    fd.append("phone", f.phone);
    fd.append("school", f.school);
    if (isThesis) {
      fd.append("field", f.field);
      fd.append("team", String(f.team));
    }
    fd.append("t", String(started.current));
    fd.append("website", f.website); // Honeypot
    fd.append("cover", cover!);
    fd.append("cv", cv!);
    try {
      const res = await fetch("/api/karriere", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Senden fehlgeschlagen.");
      setStatus("ok");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Senden fehlgeschlagen.");
      setStatus("error");
    }
  };

  const options: { id: Kind; label: string; icon: typeof Sparkles }[] = [
    { id: "Initiativbewerbung", label: "Initiativbewerbung", icon: Sparkles },
    { id: "Diplomarbeit", label: "Diplomarbeit (HTL)", icon: GraduationCap },
  ];

  if (status === "ok") {
    return (
      <div className="mt-8 flex flex-col items-center rounded-2xl border border-accent/40 bg-accent/5 px-6 py-12 text-center">
        <CheckCircle2 size={44} className="text-accent" />
        <h3 className="font-display mt-4 text-xl font-semibold text-white">
          Bewerbung eingegangen
        </h3>
        <p className="mt-2 max-w-md text-sm text-muted">
          Danke, {f.first}! Du erhältst eine Bestätigung per E-Mail. Wir melden
          uns so bald wie möglich bei dir.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-6">
      {/* Art der Bewerbung */}
      <div>
        <span className="mb-1.5 block text-xs font-medium text-muted">
          Art der Bewerbung
        </span>
        <div
          role="radiogroup"
          aria-label="Art der Bewerbung"
          className="grid grid-cols-1 gap-2 sm:grid-cols-2"
        >
          {options.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={kind === id}
              onClick={() => setKind(id)}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                kind === id
                  ? "border-accent bg-accent/10 text-white"
                  : "border-border text-muted hover:border-accent/50 hover:text-white"
              }`}
            >
              <span
                className={`grid h-8 w-8 place-items-center rounded-lg ${kind === id ? "bg-accent text-black" : "bg-surface-elevated"}`}
              >
                <Icon size={16} />
              </span>
              {label}
            </button>
          ))}
        </div>
        {reference && (
          <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted">
            Bezug: <span className="text-white">{reference}</span>
            <button
              type="button"
              aria-label="Bezug entfernen"
              onClick={() => setReference("")}
              className="hover:text-white"
            >
              <X size={13} />
            </button>
          </p>
        )}
      </div>

      {/* Persönliche Daten */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Vorname *">
          <input
            required
            maxLength={80}
            autoComplete="given-name"
            value={f.first}
            onChange={(e) => set("first", cleanName(e.target.value))}
            className={input}
          />
        </Field>
        <Field label="Nachname *">
          <input
            required
            maxLength={80}
            autoComplete="family-name"
            value={f.last}
            onChange={(e) => set("last", cleanName(e.target.value))}
            className={input}
          />
        </Field>
        <Field label="E-Mail *">
          <input
            required
            type="email"
            inputMode="email"
            maxLength={120}
            autoComplete="email"
            placeholder="name@beispiel.at"
            value={f.email}
            onChange={(e) => set("email", e.target.value.replace(/\s/g, ""))}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            className={`${input} ${touched.email && !EMAIL_RE.test(f.email) ? "!border-red-500/70" : ""}`}
          />
          {touched.email && !EMAIL_RE.test(f.email) && (
            <span className="mt-1 block text-[0.7rem] text-red-400">
              Bitte eine gültige E-Mail-Adresse mit @ eingeben.
            </span>
          )}
        </Field>
        <Field label="Telefonnummer *">
          <input
            required
            type="tel"
            inputMode="tel"
            maxLength={16}
            autoComplete="tel"
            placeholder="+436601234567"
            value={f.phone}
            onChange={(e) => set("phone", cleanPhone(e.target.value))}
            onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
            className={`${input} ${touched.phone && !PHONE_RE.test(f.phone) ? "!border-red-500/70" : ""}`}
          />
          <span
            className={`mt-1 block text-[0.7rem] ${touched.phone && !PHONE_RE.test(f.phone) ? "text-red-400" : "text-muted/70"}`}
          >
            Nur Ziffern, optional mit + am Anfang (6–15 Stellen)
          </span>
        </Field>
        <Field
          label="Schule / Hochschule *"
          className={isThesis ? "" : "sm:col-span-2"}
        >
          <input
            required
            maxLength={140}
            autoComplete="organization"
            placeholder="z. B. HTL Dornbirn"
            value={f.school}
            onChange={(e) => set("school", cleanText(e.target.value))}
            className={input}
          />
        </Field>
        {isThesis && (
          <Field label="Fachrichtung / Abteilung *">
            <input
              required
              maxLength={140}
              placeholder="z. B. Informatik"
              value={f.field}
              onChange={(e) => set("field", cleanText(e.target.value))}
              className={input}
            />
          </Field>
        )}
        {isThesis && (
          <div className="sm:col-span-2">
            <span className="mb-1.5 block text-xs font-medium text-muted">
              Anzahl Teammitglieder (inkl. dir) *
            </span>
            <div className="inline-flex items-center gap-4 rounded-xl border border-border bg-surface px-3 py-2">
              <button
                type="button"
                aria-label="Weniger"
                onClick={() => set("team", Math.max(1, f.team - 1))}
                className="grid h-8 w-8 place-items-center rounded-full border border-border text-white transition hover:border-accent"
              >
                <Minus size={14} />
              </button>
              <span className="w-6 text-center text-lg font-bold text-white">
                {f.team}
              </span>
              <button
                type="button"
                aria-label="Mehr"
                onClick={() => set("team", Math.min(5, f.team + 1))}
                className="grid h-8 w-8 place-items-center rounded-full border border-border text-white transition hover:border-accent"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Uploads */}
      <div className="grid gap-4 sm:grid-cols-2">
        <FileDrop
          label="Anschreiben (PDF) *"
          file={cover}
          onChange={setCover}
        />
        <FileDrop label="Lebenslauf (PDF) *" file={cv} onChange={setCv} />
      </div>

      {/* Honeypot gegen Bots */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        value={f.website}
        onChange={(e) => set("website", e.target.value)}
        className="hidden"
      />

      <label className="flex items-start gap-3 text-xs text-muted">
        <input
          type="checkbox"
          checked={f.ok}
          onChange={(e) => set("ok", e.target.checked)}
          className="mt-0.5 accent-[#ffbd39]"
        />
        <span>
          Ich habe die{" "}
          <Link href="/datenschutz" className="text-accent underline">
            Datenschutzerklärung
          </Link>{" "}
          gelesen und bin mit der Verarbeitung meiner Daten zur Bewerbung
          einverstanden.
        </span>
      </label>

      {status === "error" && (
        <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={!valid || status === "sending"}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-bold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Send size={15} />{" "}
        {status === "sending" ? "Wird gesendet …" : "Bewerbung absenden"}
      </button>
    </form>
  );
}
