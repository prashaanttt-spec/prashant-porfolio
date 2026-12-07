import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  headingPrefix: string;
  headingAccent: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  headingPrefix,
  headingAccent,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  const alignClasses =
    align === "center"
      ? "mx-auto text-center items-center"
      : "text-left items-start";

  return (
    <div className={`mb-12 flex max-w-3xl flex-col gap-3 ${alignClasses}`}>
      <span className="font-label inline-flex items-center gap-2 rounded-full border border-[var(--border-glass)] bg-[var(--surface)]/80 px-3.5 py-1 text-[11px] text-[var(--lime-text)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--lime)]" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--fg-page)] sm:text-5xl">
        {headingPrefix}{" "}
        <span className="font-serif-accent text-[var(--lime-text)]">
          {headingAccent}
        </span>
      </h2>
      {subtitle ? (
        <p className="text-base leading-relaxed text-[var(--muted)] sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
