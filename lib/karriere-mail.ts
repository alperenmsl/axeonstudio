import { site } from "@/lib/content";

export type ApplicationData = {
  kind: "Initiativbewerbung" | "Diplomarbeit";
  reference: string;
  first: string;
  last: string;
  email: string;
  phone: string;
  school: string;
  field: string;
  team: number;
  coverName: string;
  cvName: string;
};

// Helle, ruhige Farbpalette
const C = {
  page: "#f4f2ed",
  card: "#ffffff",
  line: "#ebe7dd",
  ink: "#17140e", // Überschriften
  text: "#4b473e", // Fließtext
  muted: "#8d887b", // Labels, Footer
  gold: "#ffbd39", // Button, Akzentlinie
  goldText: "#8a5d00", // Gold als Textfarbe (lesbar auf Weiß)
  goldSoft: "#fff6df",
  goldBorder: "#f1dca2",
  soft: "#faf8f3",
};
const FONT = "-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const when = () =>
  new Date().toLocaleString("de-AT", { timeZone: "Europe/Vienna", dateStyle: "medium", timeStyle: "short" });

/** Gemeinsamer Rahmen: heller Hintergrund, weiße Karte, feine Goldlinie, Footer */
function shell(preheader: string, inner: string) {
  return `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>Axeon Studio</title></head>
<body style="margin:0;padding:0;background:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.page};">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page};">
<tr><td align="center" style="padding:40px 16px;">
  <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px;font-family:${FONT};">
    <tr><td style="padding:0 4px 18px;font-size:13px;font-weight:700;letter-spacing:0.42em;color:${C.ink};">AXEON</td></tr>
    <tr><td style="background:${C.card};border:1px solid ${C.line};border-top:3px solid ${C.gold};border-radius:12px;padding:36px 32px;">
      ${inner}
    </td></tr>
    <tr><td align="center" style="padding:24px 8px 0;font-size:12px;line-height:1.7;color:${C.muted};">
      ${esc(site.fullName)} · ${esc(site.legal.street)}, ${esc(site.legal.zip)} ${esc(site.legal.city)}<br>
      <a href="${site.websiteUrl}" style="color:${C.goldText};text-decoration:none;">${esc(site.website)}</a>
      &nbsp;·&nbsp;<a href="${site.websiteUrl}/impressum" style="color:${C.muted};">Impressum</a>
      &nbsp;·&nbsp;<a href="${site.websiteUrl}/datenschutz" style="color:${C.muted};">Datenschutz</a>
    </td></tr>
  </table>
</td></tr></table></body></html>`;
}

const badge = (t: string) =>
  `<span style="display:inline-block;background:${C.goldSoft};border:1px solid ${C.goldBorder};border-radius:999px;padding:5px 12px;font-size:10px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:${C.goldText};">${esc(t)}</span>`;

const label = (t: string) =>
  `<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:${C.muted};">${esc(t)}</p>`;

const row = (l: string, value: string, link?: string) => `
<tr>
  <td style="padding:13px 0;border-top:1px solid ${C.line};width:140px;vertical-align:top;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:${C.muted};">${esc(l)}</td>
  <td style="padding:13px 0;border-top:1px solid ${C.line};vertical-align:top;font-size:15px;color:${C.ink};">${
    link ? `<a href="${link}" style="color:${C.ink};text-decoration:underline;text-decoration-color:${C.goldBorder};">${esc(value)}</a>` : esc(value)
  }</td>
</tr>`;

const teamText = (n: number) => `${n} ${n === 1 ? "Person" : "Personen"}`;

/** Mail an dich: neue Bewerbung */
export function applicationMail(d: ApplicationData) {
  const rows = [
    d.reference && row("Bezug", d.reference),
    row("E-Mail", d.email, `mailto:${d.email}`),
    row("Telefon", d.phone, `tel:${d.phone.replace(/[^\d+]/g, "")}`),
    row("Schule", d.school),
    d.kind === "Diplomarbeit" && row("Fachrichtung", d.field),
    d.kind === "Diplomarbeit" && row("Team", teamText(d.team)),
  ]
    .filter(Boolean)
    .join("");

  const file = (n: string, border: boolean) =>
    `<tr><td style="padding:12px 16px;${border ? `border-top:1px solid ${C.line};` : ""}font-size:14px;color:${C.ink};">
      <span style="color:${C.goldText};font-weight:700;font-size:11px;letter-spacing:0.1em;">PDF</span>&nbsp;&nbsp;${esc(n)}
    </td></tr>`;

  const subject = encodeURIComponent(`Deine ${d.kind} bei Axeon Studio`);

  return shell(
    `${d.first} ${d.last} – ${d.kind}`,
    `
    ${badge(d.kind)}
    <h1 style="margin:18px 0 4px;font-size:28px;line-height:1.2;font-weight:700;color:${C.ink};">${esc(d.first)} ${esc(d.last)}</h1>
    <p style="margin:0 0 28px;font-size:13px;color:${C.muted};">Eingegangen am ${esc(when())}</p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-bottom:1px solid ${C.line};">${rows}</table>

    <div style="margin-top:28px;">${label("Anhänge")}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.soft};border:1px solid ${C.line};border-radius:10px;">
      ${file(d.coverName, false)}
      ${file(d.cvName, true)}
    </table>

    <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:32px;"><tr>
      <td style="background:${C.gold};border-radius:999px;">
        <a href="mailto:${d.email}?subject=${subject}" style="display:inline-block;padding:13px 28px;font-size:14px;font-weight:700;color:#1a1306;text-decoration:none;">Antworten</a>
      </td>
    </tr></table>`,
  );
}

/** Bestätigung an den Bewerber */
export function confirmationMail(d: ApplicationData) {
  const steps = [
    ["1", "Prüfung", "Wir sehen uns deine Unterlagen in Ruhe an."],
    ["2", "Rückmeldung", "Du hörst persönlich von uns – in der Regel innerhalb weniger Tage."],
    ["3", "Kennenlernen", "Bei Interesse vereinbaren wir ein kurzes Gespräch."],
  ]
    .map(
      ([n, t, x]) => `
    <tr>
      <td style="padding:11px 0;width:32px;vertical-align:top;font-size:13px;font-weight:700;color:${C.goldText};">${n}</td>
      <td style="padding:11px 0;vertical-align:top;font-size:14px;line-height:1.55;color:${C.text};"><strong style="color:${C.ink};">${t}</strong><br>${x}</td>
    </tr>`,
    )
    .join("");

  return shell(
    "Deine Bewerbung ist bei uns eingegangen.",
    `
    ${badge("Bewerbung eingegangen")}
    <h1 style="margin:18px 0 12px;font-size:28px;line-height:1.2;font-weight:700;color:${C.ink};">Danke, ${esc(d.first)}.</h1>
    <p style="margin:0 0 28px;font-size:15px;line-height:1.7;color:${C.text};">
      Wir haben deine ${esc(d.kind)}${d.reference ? ` (${esc(d.reference)})` : ""} samt Anschreiben und Lebenslauf erhalten.
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-bottom:1px solid ${C.line};">
      ${row("Art", d.kind)}
      ${row("Schule", d.school)}
      ${d.kind === "Diplomarbeit" ? row("Team", teamText(d.team)) : ""}
    </table>

    <div style="margin-top:30px;">${label("Wie geht es weiter?")}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${steps}</table>

    <p style="margin:26px 0 0;font-size:14px;line-height:1.7;color:${C.text};">
      Liebe Grüße<br><strong style="color:${C.ink};">${esc(site.owner.split(" ").reverse().join(" "))}</strong> · ${esc(site.fullName)}
    </p>`,
  );
}