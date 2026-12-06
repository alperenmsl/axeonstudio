import { NextResponse } from "next/server";
import { site } from "@/lib/content";
import { applicationMail, confirmationMail, type ApplicationData } from "@/lib/karriere-mail";

/* ---------- Grenzen & Regeln ---------- */
const MAX_FILE = 2 * 1024 * 1024; // 2 MB je PDF
const MAX_BODY = 5 * 1024 * 1024; // Gesamtgröße der Anfrage
const MIN_FILL_MS = 4_000; // schneller kann kein Mensch Formular + 2 PDFs abschicken
const MAX_FILL_MS = 24 * 3_600_000;

const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}' .-]{0,79}$/u; // Buchstaben, Leerzeichen, ' . -
const EMAIL_RE = /^[^\s@<>()",;:\\]+@[^\s@<>()",;:\\]+\.[^\s@<>()",;:\\]{2,}$/; // muss @ enthalten
const PHONE_RE = /^\+?\d{6,15}$/; // nur Ziffern, optional + am Anfang
const TEXT_RE = /^[^<>\u0000-\u001f]{1,140}$/; // Schule, Fachrichtung, Bezug

class Bad extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

/* ---------- Spam-Bremsen (pro Serverinstanz) ---------- */
const ipHits = new Map<string, number[]>();
const mailHits = new Map<string, number[]>();

function tooMany(map: Map<string, number[]>, key: string, windowMs: number, max: number) {
  const now = Date.now();
  const recent = (map.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  map.set(key, recent);
  if (map.size > 2000) for (const [k, v] of map) if (!v.some((t) => now - t < windowMs)) map.delete(k);
  return recent.length > max;
}

const clean = (v: FormDataEntryValue | null, max = 200) =>
  (typeof v === "string" ? v : "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

/** Originalnamen behalten, nur unsichere Zeichen entfernen */
function safeName(raw: string, fallback: string) {
  let n = raw.split(/[\\/]/).pop() ?? "";
  n = n.replace(/[\u0000-\u001f<>:"|?*]/g, "_").replace(/\s+/g, " ").trim().slice(0, 120);
  if (!n || n === ".pdf") n = fallback;
  if (!n.toLowerCase().endsWith(".pdf")) n += ".pdf";
  return n;
}

/** Nur echte PDFs ohne aktive Inhalte */
async function pdfAttachment(file: FormDataEntryValue | null, name: string) {
  if (!(file instanceof File)) throw new Bad(`${name} fehlt.`);
  if (!file.name.toLowerCase().endsWith(".pdf")) throw new Bad(`${name}: Nur PDF-Dateien sind erlaubt.`);
  if (file.type && file.type !== "application/pdf") throw new Bad(`${name}: Nur PDF-Dateien sind erlaubt.`);
  if (file.size === 0 || file.size > MAX_FILE) throw new Bad(`${name}: Datei ist leer oder größer als 2 MB.`);

  const buf = Buffer.from(await file.arrayBuffer());
  if (buf.subarray(0, 5).toString("latin1") !== "%PDF-") throw new Bad(`${name} ist keine gültige PDF-Datei.`);

  // Einfache Prüfung auf aktive Inhalte (JavaScript, Startaktionen, eingebettete Dateien)
  const raw = buf.toString("latin1");
  if (/\/(JavaScript|JS|Launch|EmbeddedFiles?|RichMedia|XFA)\b/.test(raw)) {
    throw new Bad(`${name} enthält aktive Inhalte und kann nicht angenommen werden. Bitte als „normales" PDF exportieren.`);
  }
  return buf;
}

export async function POST(req: Request) {
  try {
    // 1) Größe vorab prüfen
    const len = Number(req.headers.get("content-length") ?? 0);
    if (len > MAX_BODY) throw new Bad("Die Dateien sind zu groß.", 413);

    // 2) Herkunft prüfen: nur Anfragen von der eigenen Website (CSRF-Schutz)
    const origin = req.headers.get("origin");
    const allowed = new Set(
      [req.headers.get("host"), req.headers.get("x-forwarded-host"), new URL(site.websiteUrl).host, "www." + new URL(site.websiteUrl).host].filter(
        Boolean,
      ) as string[],
    );
    let originHost = "";
    try {
      originHost = origin ? new URL(origin).host : "";
    } catch {}
    if (!originHost || !allowed.has(originHost)) throw new Bad("Anfrage nicht erlaubt.", 403);

    // 3) Rate-Limit pro IP: max. 5 Bewerbungen / Stunde
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    if (tooMany(ipHits, ip, 3_600_000, 5)) throw new Bad("Zu viele Anfragen. Bitte später erneut versuchen.", 429);

    const fd = await req.formData();

    // 4) Honeypot: Bots füllen das versteckte Feld aus -> still verwerfen
    if (clean(fd.get("website"))) return NextResponse.json({ ok: true });

    // 5) Zeitprüfung: zu schnell oder uralt = Bot / Replay
    const age = Date.now() - Number(clean(fd.get("t"), 16));
    if (!Number.isFinite(age) || age < MIN_FILL_MS || age > MAX_FILL_MS) {
      throw new Bad("Bitte versuche es in einem Moment erneut.");
    }

    // 6) Felder strikt validieren (gleiche Regeln wie im Formular – der Server vertraut dem Browser nie)
    const kind = clean(fd.get("kind"));
    if (kind !== "Initiativbewerbung" && kind !== "Diplomarbeit") throw new Bad("Ungültige Bewerbungsart.");

    const first = clean(fd.get("first"), 80);
    const last = clean(fd.get("last"), 80);
    const email = clean(fd.get("email"), 120).toLowerCase();
    const phone = clean(fd.get("phone"), 20).replace(/\s/g, "");
    const school = clean(fd.get("school"), 140);
    const reference = clean(fd.get("reference"), 140);
    const field = clean(fd.get("field"), 140);
    const team = Math.min(5, Math.max(1, parseInt(clean(fd.get("team"), 2), 10) || 1));

    if (!NAME_RE.test(first) || !NAME_RE.test(last)) throw new Bad("Bitte gültigen Vor- und Nachnamen angeben.");
    if (!EMAIL_RE.test(email)) throw new Bad("Bitte eine gültige E-Mail-Adresse mit @ angeben.");
    if (!PHONE_RE.test(phone)) throw new Bad("Die Telefonnummer darf nur Ziffern (und ein + am Anfang) enthalten.");
    if (!TEXT_RE.test(school)) throw new Bad("Bitte Schule / Hochschule angeben.");
    if (reference && !TEXT_RE.test(reference)) throw new Bad("Ungültiger Bezug.");
    if (kind === "Diplomarbeit" && !TEXT_RE.test(field)) throw new Bad("Bitte die Fachrichtung angeben.");

    // 7) Pro E-Mail-Adresse max. 3 Bewerbungen / 24 h
    if (tooMany(mailHits, email, 24 * 3_600_000, 3)) throw new Bad("Von dieser E-Mail-Adresse liegen bereits Bewerbungen vor.", 429);

    // 8) Dateien prüfen
    const cover = await pdfAttachment(fd.get("cover"), "Anschreiben");
    const cv = await pdfAttachment(fd.get("cv"), "Lebenslauf");

    let coverName = safeName((fd.get("cover") as File).name, "Anschreiben.pdf");
    const cvName = safeName((fd.get("cv") as File).name, "Lebenslauf.pdf");
    if (coverName.toLowerCase() === cvName.toLowerCase()) coverName = `Anschreiben - ${coverName}`;

    const data: ApplicationData = { kind, reference, first, last, email, phone, school, field, team, coverName, cvName };

    // 9) Versand
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) throw new Error("RESEND_API_KEY fehlt");
    const from = process.env.MAIL_FROM || "Axeon Karriere <onboarding@resend.dev>";
    const to = process.env.CAREER_TO || site.email;

    const send = (payload: Record<string, unknown>) =>
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, ...payload }),
      });

    const res = await send({
      to: [to],
      reply_to: email,
      subject: `${kind}${reference ? `: ${reference}` : ""} – ${first} ${last}`,
      html: applicationMail(data),
      attachments: [
        { filename: coverName, content: cover.toString("base64") },
        { filename: cvName, content: cv.toString("base64") },
      ],
    });
    if (!res.ok) throw new Error("Mailversand fehlgeschlagen: " + (await res.text()));

    // Bestätigung an Bewerber (Fehler hier sollen die Bewerbung nicht scheitern lassen)
    try {
      const conf = await send({
        to: [email],
        subject: "Ihre Bewerbung bei Axeon Studio ist eingegangen",
        html: confirmationMail(data),
        reply_to: to,
      });
      if (!conf.ok) console.error("Bestätigungsmail fehlgeschlagen:", await conf.text());
    } catch (e) {
      console.error("Bestätigungsmail fehlgeschlagen:", e);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof Bad) return NextResponse.json({ error: err.message }, { status: err.status });
    console.error("Karriere-API Fehler:", err);
    return NextResponse.json(
      { error: "Senden fehlgeschlagen. Bitte versuche es später erneut oder schreibe an " + site.email },
      { status: 500 },
    );
  }
}