import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";

// Überschriften: markante, moderne Grotesk mit Charakter
const heading = Bricolage_Grotesque({
  variable: "--font-heading",
  subsets: ["latin"],
});

// Fließtext: ruhig und gut lesbar
// (Variablenname bleibt --font-dm-sans, damit globals.css unverändert funktioniert)
const body = Instrument_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${site.fullName} – Webdesign & Entwicklung in Vorarlberg`,
  description: site.description,
  keywords: [
    "Webdesign",
    "Webentwicklung",
    "Dornbirn",
    "Vorarlberg",
    "Axeon",
    "Axeon Studio",
    "Logo Design",
    "Hosting",
    "Marketing",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      data-scroll-behavior="smooth"
      className={`${heading.variable} ${body.variable} h-full`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full overflow-x-hidden bg-background text-foreground antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
