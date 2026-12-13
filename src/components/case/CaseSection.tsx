import type { ReactNode } from "react";
import { caseContainer, Swap, type Breakpoint } from "./shared";

type CaseSectionProps = {
  /** Anchor id; the <h2> gets `${id}-title`. */
  id: string;
  /** "01 — The problem" (shown uppercase, accent, mono). */
  label: string;
  title: string;
  /** Shorter phone title (shown below `compactBelow`). */
  titleShort?: string;
  /** Muted paragraph under the title (max 720px wide). */
  intro?: string;
  /** Phone intro. Pass `null` to hide the intro on phones. */
  introShort?: string | null;
  /** Breakpoint where the short title/intro switch to the long ones. Default "sm". */
  compactBelow?: Breakpoint;
  /** Vertical rhythm: "default" = 112px (DataBridge), "compact" = 104px (AgroVision / Elite). */
  spacing?: "default" | "compact";
  children: ReactNode;
  className?: string;
};

const pad = {
  default: "py-12 sm:py-20 lg:py-28",
  compact: "py-12 sm:py-20 lg:py-26",
};

const hideBelow: Record<Breakpoint, string> = {
  sm: "hidden sm:block",
  md: "hidden md:block",
  lg: "hidden lg:block",
};

/**
 * Case-study section: top rule, "NN — LABEL", <h2>, optional intro, content.
 * Header → content gap is 20px on phones, 40px from sm up.
 */
export function CaseSection({
  id,
  label,
  title,
  titleShort,
  intro,
  introShort,
  compactBelow = "sm",
  spacing = "default",
  children,
  className = "",
}: CaseSectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={`scroll-mt-20 border-t border-border ${className}`}>
      <div className={`${caseContainer} ${pad[spacing]}`}>
        <header className="mb-5 flex flex-col gap-3 sm:mb-10">
          <p className="text-mono-label text-accent">{label}</p>
          <h2 id={headingId} className="text-[1.875rem] leading-[1.15] font-medium tracking-[-0.01em] sm:text-display-l">
            <Swap long={title} short={titleShort} at={compactBelow} />
          </h2>
          {intro ? (
            <p
              className={`max-w-[720px] text-body-l text-muted ${introShort === null ? hideBelow[compactBelow] : ""}`}
            >
              {introShort ? <Swap long={intro} short={introShort} at={compactBelow} /> : intro}
            </p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  );
}
