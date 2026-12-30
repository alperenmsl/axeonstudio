import Link from "next/link";
import { footerServices, navLinks, site } from "@/lib/content";

const YEAR = 2026;

type IconProps = { className?: string };

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function InstagramIcon({ className }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function FacebookIcon({ className }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const socials = [
  { label: "Instagram", href: site.socials.instagram, Icon: InstagramIcon },
  { label: "LinkedIn", href: site.socials.linkedin, Icon: LinkedinIcon },
  { label: "Facebook", href: site.socials.facebook, Icon: FacebookIcon },
];

const linkClass =
  "text-muted underline decoration-transparent decoration-2 underline-offset-4 transition hover:text-white hover:decoration-accent";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080808]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-5 md:px-8 md:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.3fr] lg:gap-10">
          {/* Marke und Aufruf */}
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-white">
              {site.fullName}
            </p>
            <p className="mt-3 max-w-xs leading-relaxed text-muted">
              Websites und Logos für kleine Unternehmen – persönlich aus
              Dornbirn.
            </p>
            <Link
              href="/#contact"
              className="mt-7 inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black transition hover:brightness-110"
            >
              Projekt anfragen
            </Link>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 ${linkClass}`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Seiten */}
          <nav aria-label="Seiten">
            <h3 className="text-sm font-semibold text-white">Seiten</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Leistungen */}
          <div>
            <h3 className="text-sm font-semibold text-white">Leistungen</h3>
            <ul className="mt-5 space-y-3">
              {footerServices.map((service) => (
                <li key={service}>
                  <Link href="/#services" className={linkClass}>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="text-sm font-semibold text-white">Kontakt</h3>
            <ul className="mt-5 space-y-3 text-muted">
              <li>{site.address}</li>
              <li>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className={linkClass}
                >
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={linkClass}>
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Abschlusszeile */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {YEAR} {site.fullName}, {site.legal.city}
          </p>

          <p className="flex items-center gap-2">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
            Aktuell frei für neue Projekte
          </p>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li>
              <Link href="/impressum" className={linkClass}>
                Impressum
              </Link>
            </li>
            <li>
              <Link href="/datenschutz" className={linkClass}>
                Datenschutz
              </Link>
            </li>
            <li>
              <Link href="/#home" className={linkClass}>
                Nach oben
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
