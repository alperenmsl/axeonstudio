/**
 * Karriere-Portal – hier pflegst du alle Inhalte.
 * Stellen oder Themen einfach hinzufügen/entfernen. Leere Liste = Hinweis "aktuell keine offenen Stellen".
 * ACHTUNG: Die Einträge unten sind BEISPIELE – bitte durch echte ersetzen.
 */

export type JobType = "Praktikum" | "Teilzeit" | "Vollzeit" | "Freelance";

export type Job = {
  id: string;
  title: string;
  type: JobType;
  location: string;
  hours?: string;
  summary: string;
  tasks: string[];
  requirements: string[];
  offer: string[];
};

export type Thesis = {
  id: string;
  title: string;
  field: "Informatik" | "Medientechnik" | "Elektronik" | "Wirtschaftsingenieurwesen" | "Allgemein";
  team: string; // z. B. "1–3 Personen"
  tech: string[];
  summary: string;
  goals: string[];
};

export const jobs: Job[] = [
  {
    id: "praktikum-webentwicklung",
    title: "Praktikum Webentwicklung (HTL / Pflichtpraktikum)",
    type: "Praktikum",
    location: "Dornbirn · Hybrid möglich",
    hours: "Dauer nach Vereinbarung (z. B. 4–12 Wochen)",
    summary:
      "Du arbeitest an echten Kundenprojekten mit und lernst den kompletten Ablauf von Design bis Launch kennen.",
    tasks: [
      "Umsetzung von Seiten mit Next.js, React und TypeScript",
      "Mitarbeit an Design und Responsive-Umsetzung",
      "Testen, Fehler beheben, Inhalte einpflegen",
    ],
    requirements: [
      "Schüler/in oder Student/in (z. B. HTL Informatik, Medientechnik)",
      "Grundkenntnisse in HTML, CSS und JavaScript",
      "Lust zu lernen und selbstständig zu arbeiten",
    ],
    offer: [
      "Persönliche Betreuung direkt durch den Inhaber",
      "Praxisbestätigung / Zeugnis",
      "Flexible Zeiteinteilung",
    ],
  },
];

export const theses: Thesis[] = [
  {
    id: "dipl-buchungssystem",
    title: "Modulares Buchungssystem für Kleinunternehmen",
    field: "Informatik",
    team: "1–3 Personen",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    summary:
      "Entwicklung eines schlanken, wiederverwendbaren Buchungssystems (Termine/Tische) für Friseure, Restaurants und Studios – inklusive Admin-Bereich und E-Mail-Benachrichtigung.",
    goals: [
      "Analyse bestehender Lösungen und Anforderungen kleiner Betriebe",
      "Prototyp mit Kalender, Slots und Bestätigungs-Mails",
      "Evaluierung mit echten Testbetrieben",
    ],
  },
  {
    id: "dipl-ki-texte",
    title: "KI-gestützte Inhaltserstellung für Websites",
    field: "Informatik",
    team: "1–2 Personen",
    tech: ["LLM-APIs", "TypeScript", "Prompt Engineering"],
    summary:
      "Untersuchung und Umsetzung eines Assistenten, der aus wenigen Eckdaten passende Website-Texte und Meta-Daten vorschlägt.",
    goals: [
      "Vergleich verschiedener Modelle und Ansätze",
      "Qualitätsbewertung mit Nutzertests",
      "Integration in einen Redaktions-Workflow",
    ],
  },
  {
    id: "dipl-eigenes-thema",
    title: "Eigenes Thema vorschlagen",
    field: "Allgemein",
    team: "nach Vereinbarung",
    tech: [],
    summary:
      "Du hast eine eigene Idee rund um Web, App oder Design? Schick mir deinen Vorschlag, wir besprechen Umfang, Betreuung und Nutzen für beide Seiten.",
    goals: ["Gemeinsame Themenfindung", "Abstimmung mit deiner Schule / deinem Betreuer"],
  },
];

export const process = [
  { title: "Melden", text: "Du wählst eine Stelle oder ein Thema – oder bewirbst dich initiativ." },
  { title: "Kennenlernen", text: "Kurzes Gespräch (online oder vor Ort) zu Erwartungen und Ablauf." },
  { title: "Start", text: "Wir legen Ziele, Zeitplan und – bei Diplomarbeiten – die Abstimmung mit deiner Schule fest." },
];