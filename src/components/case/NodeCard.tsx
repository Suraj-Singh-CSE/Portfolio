import type { ReactNode } from "react";

export type NodeCardProps = {
  /** Mono label, e.g. "Stage 01" / "Client" (rendered uppercase). */
  label: string;
  title: string;
  /** Mono description (Mono/S). */
  desc?: ReactNode;
  /** Accent border + accent dot. */
  active?: boolean;
  /** Small accent pill on the right of the label row, e.g. "human ✓". */
  badge?: string;
  /** Element to render as. "button" is used by interactive flows. */
  as?: "div" | "button";
  onClick?: () => void;
  pressed?: boolean;
  controls?: string;
  className?: string;
};

/**
 * One node in a diagram (same look as the hero pipeline graph):
 * surface card, 10px radius, dot + mono label, 20px title, mono description.
 */
export function NodeCard({
  label,
  title,
  desc,
  active = false,
  badge,
  as = "div",
  onClick,
  pressed,
  controls,
  className = "",
}: NodeCardProps) {
  const classes = `flex h-full w-full flex-col gap-2 rounded-node border bg-surface px-4 pb-4 pt-3.5 text-left ${
    active ? "border-accent" : "border-border"
  } ${
    as === "button"
      ? "cursor-pointer transition-colors hover:border-accent-line motion-reduce:transition-none " +
        (active ? "hover:border-accent" : "")
      : ""
  } ${className}`;

  const body = (
    <>
      <span className="flex min-h-[15px] items-center gap-2">
        <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${active ? "bg-accent" : "bg-muted"}`} />
        <span className="whitespace-nowrap text-mono-label text-muted">{label}</span>
        {badge ? (
          <span className="ml-auto whitespace-nowrap rounded-full border border-accent-line bg-accent-soft px-2 py-0.5 font-mono text-[11px] leading-[1.4] text-accent">
            {badge}
          </span>
        ) : null}
      </span>
      <span className="text-heading-s text-text">{title}</span>
      {desc ? <span className="font-mono text-[11px] leading-[1.4] text-muted">{desc}</span> : null}
    </>
  );

  if (as === "button") {
    return (
      <button type="button" onClick={onClick} aria-pressed={pressed} aria-controls={controls} className={classes}>
        {body}
      </button>
    );
  }
  return <div className={classes}>{body}</div>;
}
