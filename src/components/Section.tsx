import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  /** e.g. "01 — How I work" (shown uppercase, accent, mono) */
  label: string;
  title: string;
  /** Optional muted paragraph shown to the right of the title on desktop */
  intro?: string;
  children: ReactNode;
  className?: string;
};

// Standard page section: top border, "NN — LABEL" + big title, then content.
// Spacing matches Figma: 96–120px top/bottom on desktop, 48px on mobile.
export function Section({ id, label, title, intro, children, className = "" }: SectionProps) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-20 border-t border-border ${className}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-14 md:py-24">
        <header className="mb-6 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="flex flex-col gap-3">
            <p className="text-mono-label text-accent">{label}</p>
            <h2 id={headingId} className="text-heading-m md:text-display-l">
              {title}
            </h2>
          </div>
          {intro ? (
            <p className="text-body-m text-muted md:max-w-[356px] md:text-body-l">{intro}</p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  );
}
