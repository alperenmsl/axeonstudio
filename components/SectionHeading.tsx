type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  /** Nicht mehr verwendet – bleibt nur, damit bestehende Aufrufe weiter funktionieren. */
  watermark?: string;
};

export function SectionHeading({
  title,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`mb-10 flex flex-col sm:mb-14 md:mb-16 ${alignment}`}>
      <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance text-white sm:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
