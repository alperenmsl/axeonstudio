import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Restaurant-Demo – Axeon Studio",
  description:
    "Interaktive Demo-Vorlage für Restaurants: Speisekarte, Reservierung & Anpassung live.",
  robots: { index: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
