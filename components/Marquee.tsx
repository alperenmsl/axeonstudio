const items = [
  "Web Design",
  "Web Entwicklung",
  "Logo Design",
  "Branding",
  "App Entwicklung",
  "24/7 Hosting",
  "Security",
  "Marketing",
];

const fade =
  "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)";

export function Marquee() {
  return (
    <div
      className="marquee-wrap relative overflow-hidden border-y border-white/10 py-3.5"
      aria-label="Leistungen"
      style={{ maskImage: fade, WebkitMaskImage: fade }}
    >
      <style>{`
        @keyframes axeon-marquee { to { transform: translateX(-50%); } }
        .axeon-track { animation: axeon-marquee 45s linear infinite; }
        .marquee-wrap:hover .axeon-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .axeon-track { animation: none; } }
      `}</style>

      <div className="axeon-track flex w-max">
        {[0, 1].map((set) => (
          <ul
            key={set}
            aria-hidden={set === 1}
            className="flex shrink-0 items-center"
          >
            {items.map((item) => (
              <li key={item} className="flex items-center">
                <span className="font-display px-6 text-sm font-medium text-white/60 sm:text-base">
                  {item}
                </span>
                <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
