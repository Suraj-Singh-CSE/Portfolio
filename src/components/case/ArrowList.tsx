import type { ReactNode } from "react";

/**
 * Bullet list with accent "→" markers.
 * default: Highlights style (gap 14px, max 880px wide).
 * divided: each item has a bottom rule and 14px vertical padding (Lessons style).
 */
export function ArrowList({
  items,
  divided = false,
  className = "",
}: {
  items: ReactNode[];
  divided?: boolean;
  className?: string;
}) {
  return (
    <ul className={`flex flex-col ${divided ? "gap-4" : "max-w-[880px] gap-3.5"} ${className}`}>
      {items.map((item, i) => (
        <li
          key={i}
          className={`flex items-start ${divided ? "gap-3 border-b border-border py-3.5" : "gap-3.5"}`}
        >
          <span aria-hidden="true" className="shrink-0 pt-[3px] text-mono-m text-accent">
            →
          </span>
          <span className="text-body-l text-text">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Highlights bullet list (alias of the default ArrowList). */
export function Highlights({ items, className }: { items: ReactNode[]; className?: string }) {
  return <ArrowList items={items} className={className} />;
}

export type ListColumn = { label: string; items: ReactNode[] };

/**
 * Two (or more) labelled divided lists side by side, e.g. Lessons "Learned" / "Next".
 * Column labels are <h3>. Phones: stacked, 32px apart.
 */
export function ListColumns({ columns }: { columns: ListColumn[] }) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16">
      {columns.map((col) => (
        <div key={col.label} className="flex flex-col gap-4">
          <h3 className="text-mono-label text-muted">{col.label}</h3>
          <ArrowList items={col.items} divided />
        </div>
      ))}
    </div>
  );
}
