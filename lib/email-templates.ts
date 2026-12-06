import { site } from "@/lib/content";

// Helle, ruhige Farbpalette (identisch mit den Karriere-Mails)
const C = {
  page: "#f4f2ed",
  card: "#ffffff",
  soft: "#faf8f3",
  line: "#ebe7dd",
  ink: "#17140e", // Überschriften, wichtige Werte
  text: "#4b473e", // Fließtext
  muted: "#8d887b", // Labels, Footer
  gold: "#ffbd39", // Button, Akzentlinie
  goldText: "#8a5d00", // Gold als Textfarbe (lesbar auf Weiß)
  goldSoft: "#fff6df",
  goldBorder: "#f1dca2",
};
const FONT = "-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";

export function esc(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function button(href: string, label: string, primary = true) {
  const bg = primary ? C.gold : C.card;
  const color = primary ? "#1a1306" : C.ink;
  const border = primary ? C.gold : C.line;
  return `
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="display:inline-table;margin:0 8px 8px 0;">
    <tr>
      <td bgcolor="${bg}" style="border-radius:999px;border:1px solid ${border};">
        <a href="${href}" style="display:inline-block;padding:13px 28px;font-family:${FONT};font-size:14px;font-weight:700;color:${color};text-decoration:none;border-radius:999px;">${label}</a>
      </td>
    </tr>
  </table>`;
}

function badge(label: string) {
  return `<span style="display:inline-block;background:${C.goldSoft};border:1px solid ${C.goldBorder};border-radius:999px;padding:5px 12px;font-family:${FONT};font-size:10px;font-weight:700;letter-spacing:0.16em;color:${C.goldText};text-transform:uppercase;">${label}</span>`;
}

function label(text: string) {
  return `<p style="margin:0 0 10px;font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:0.14em;color:${C.muted};text-transform:uppercase;">${text}</p>`;
}

function layout(preheader: string, content: string) {
  const base = site.websiteUrl;
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light only" />
  <meta name="supported-color-schemes" content="light only" />
  <title>${esc(site.fullName)}</title>
</head>
<body style="margin:0;padding:0;background:${C.page};" bgcolor="${C.page}">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.page};">${esc(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.page}">
    <tr>
      <td align="center" style="padding:40px 16px;">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:560px;">
          <tr>
            <td align="left" style="padding:0 4px 18px;font-family:${FONT};font-size:13px;font-weight:700;letter-spacing:0.42em;color:${C.ink};">AXEON</td>
          </tr>
          <tr>
            <td bgcolor="${C.card}" style="background:${C.card};border:1px solid ${C.line};border-top:3px solid ${C.gold};border-radius:12px;padding:36px 32px;font-family:${FONT};color:${C.text};">
              ${content}
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:24px 8px 0;font-family:${FONT};font-size:12px;line-height:1.7;color:${C.muted};">
              ${esc(site.fullName)} · ${esc(site.legal.street)}, ${esc(site.legal.zip)} ${esc(site.legal.city)}<br />
              <a href="${base}" style="color:${C.goldText};text-decoration:none;">${esc(site.website)}</a>
              &nbsp;·&nbsp;
              <a href="${base}/impressum" style="color:${C.muted};text-decoration:underline;">Impressum</a>
              &nbsp;·&nbsp;
              <a href="${base}/datenschutz" style="color:${C.muted};text-decoration:underline;">Datenschutz</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function row(l: string, value: string) {
  return `
  <tr>
    <td style="padding:13px 0;border-top:1px solid ${C.line};font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:0.14em;color:${C.muted};text-transform:uppercase;width:120px;vertical-align:top;">${l}</td>
    <td style="padding:13px 0;border-top:1px solid ${C.line};font-family:${FONT};font-size:15px;color:${C.ink};vertical-align:top;">${value}</td>
  </tr>`;
}

function messageBox(message: string, color: string, size = 15) {
  return `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td bgcolor="${C.soft}" style="background:${C.soft};border:1px solid ${C.line};border-left:3px solid ${C.gold};border-radius:8px;padding:18px 20px;font-family:${FONT};font-size:${size}px;line-height:1.7;color:${color};white-space:pre-wrap;">${esc(message)}</td>
    </tr>
  </table>`;
}

type Lead = {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  message: string;
};

/* ---------- Mail 1: Benachrichtigung an dich ---------- */
export function notificationEmail(lead: Lead) {
  const fullName = `${lead.firstName} ${lead.lastName}`;
  const when = new Date().toLocaleString("de-AT", {
    timeZone: "Europe/Vienna",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const reply = `mailto:${esc(lead.email)}?subject=${encodeURIComponent(
    "Re: Ihre Anfrage bei Axeon Studio",
  )}`;
  const phoneClean = lead.phone.replace(/[^\d+]/g, "");
  const none = `<span style="color:${C.muted};">nicht angegeben</span>`;

  const html = layout(
    `Neue Anfrage von ${fullName}`,
    `
    ${badge("Neue Anfrage")}
    <h1 style="margin:18px 0 4px;font-family:${FONT};font-size:28px;line-height:1.2;color:${C.ink};">${esc(fullName)}</h1>
    <p style="margin:0 0 28px;font-family:${FONT};font-size:13px;color:${C.muted};">Kontaktformular · ${esc(when)}</p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-bottom:1px solid ${C.line};margin-bottom:28px;">
      ${row("E-Mail", `<a href="${reply}" style="color:${C.ink};text-decoration:underline;text-decoration-color:${C.goldBorder};">${esc(lead.email)}</a>`)}
      ${row("Telefon", lead.phone ? `<a href="tel:${esc(phoneClean)}" style="color:${C.ink};text-decoration:underline;text-decoration-color:${C.goldBorder};">${esc(lead.phone)}</a>` : none)}
      ${row("Firma", lead.company ? esc(lead.company) : none)}
    </table>

    ${label("Nachricht")}
    <div style="margin-bottom:30px;">${messageBox(lead.message, C.ink)}</div>

    ${button(reply, "Jetzt antworten")}
    ${lead.phone ? button(`tel:${esc(phoneClean)}`, "Anrufen", false) : ""}
    `,
  );

  const text = [
    `Neue Anfrage von ${fullName} (${when})`,
    `E-Mail: ${lead.email}`,
    `Telefon: ${lead.phone || "-"}`,
    `Firma: ${lead.company || "-"}`,
    "",
    lead.message,
  ].join("\n");

  return { subject: `Neue Anfrage von ${fullName}`.replace(/[\r\n]+/g, " "), html, text };
}

/* ---------- Mail 2: Bestätigung an den Besucher ---------- */
export function confirmationEmail(lead: Lead) {
  const step = (n: number, title: string, text: string) => `
  <tr>
    <td width="32" valign="top" style="padding:11px 0;font-family:${FONT};font-size:13px;font-weight:700;color:${C.goldText};">${n}</td>
    <td valign="top" style="padding:11px 0;font-family:${FONT};font-size:14px;line-height:1.55;color:${C.text};">
      <strong style="color:${C.ink};">${title}</strong><br />${text}
    </td>
  </tr>`;

  const html = layout(
    "Ihre Anfrage ist eingegangen – ich melde mich in der Regel innerhalb von 24 Stunden.",
    `
    ${badge("Eingangsbestätigung")}
    <h1 style="margin:18px 0 12px;font-family:${FONT};font-size:28px;line-height:1.2;color:${C.ink};">Danke, ${esc(lead.firstName)}.</h1>
    <p style="margin:0 0 28px;font-family:${FONT};font-size:15px;line-height:1.7;color:${C.text};">
      Ihre Nachricht ist bei mir angekommen. Ich schaue sie mir persönlich an
      und melde mich in der Regel <strong style="color:${C.ink};">innerhalb von 24 Stunden</strong> bei Ihnen.
    </p>

    ${label("Ihre Nachricht")}
    <div style="margin-bottom:30px;">${messageBox(lead.message, C.text, 14)}</div>

    ${label("Wie geht es weiter?")}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
      ${step(1, "Ich prüfe Ihre Anfrage", "Ich lese Ihre Nachricht und überlege mir passende Vorschläge.")}
      ${step(2, "Sie hören von mir", "Ich melde mich per E-Mail oder Telefon, um offene Fragen zu klären.")}
      ${step(3, "Unverbindliches Angebot", "Danach erhalten Sie ein klares Angebot, ohne versteckte Kosten.")}
    </table>

    ${button(site.websiteUrl, "Zur Website")}

    <p style="margin:24px 0 0;font-family:${FONT};font-size:14px;line-height:1.7;color:${C.text};">
      Mit freundlichen Grüßen<br />
      <strong style="color:${C.ink};">${esc(site.owner)}</strong><br />
      ${esc(site.fullName)}
    </p>

    <p style="margin:26px 0 0;padding-top:18px;border-top:1px solid ${C.line};font-family:${FONT};font-size:12px;line-height:1.6;color:${C.muted};">
      Sie erhalten diese einmalige Bestätigung, weil Sie das Kontaktformular auf
      ${esc(site.website)} genutzt haben. Sie können direkt auf diese E-Mail antworten.
    </p>
    `,
  );

  const text = [
    `Danke, ${lead.firstName}!`,
    "",
    "Ihre Nachricht ist bei mir angekommen. Ich melde mich in der Regel innerhalb von 24 Stunden.",
    "",
    "Ihre Nachricht:",
    lead.message,
    "",
    `Mit freundlichen Grüßen`,
    `${site.owner}, ${site.fullName}`,
    site.websiteUrl,
  ].join("\n");

  return {
    subject: "Ihre Anfrage bei Axeon Studio ist eingegangen",
    html,
    text,
  };
}