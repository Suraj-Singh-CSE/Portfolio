import type { ReactNode } from "react";

export type MetaItem = {
  /** Small mono label, e.g. "role" (shown as written, not uppercased). */
  label: string;
  value: ReactNode;
  /** Optional shorter value for phones. */
  valueShort?: ReactNode;
  /** Accent colour for the value (e.g. status "Live"). */
  accent?: boolean;
};

const cols: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
};

/**
 * Facts row under the hero intro (role · timeline · stack · status).
 * Phones: 2 × N grid, each cell with a top rule. sm+: one row between two rules.
 * Rendered as a <dl> so each label is tied to its value.
 */
export function MetaGrid({ items }: { items: MetaItem[] }) {
  return (
    <dl
      className={`grid grid-cols-2 sm:gap-6 sm:border-y sm:border-border ${cols[items.length] ?? "sm:grid-cols-4"}`}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="flex min-w-0 flex-col gap-1 border-t border-border py-3 pr-3 sm:gap-1.5 sm:border-t-0 sm:py-5 sm:pr-0"
        >
          <dt className="font-mono text-[11px] leading-[1.4] text-muted">{item.label}</dt>
          <dd className={`text-body-m ${item.accent ? "text-accent" : "text-text"}`}>
            {item.valueShort !== undefined ? (
              <>
                <span className="sm:hidden">{item.valueShort}</span>
                <span className="hidden sm:inline">{item.value}</span>
              </>
            ) : (
              item.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
