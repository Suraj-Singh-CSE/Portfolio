export type Metric = {
  /** Big number, e.g. "36", "95%+", or a placeholder like "[N]". */
  value: string;
  label: string;
  /** Placeholder values render muted instead of accent. */
  placeholder?: boolean;
};

const cols: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
};

/** Row of big metrics, each under a top rule. Phones: 2 columns. */
export function Metrics({ items }: { items: Metric[] }) {
  return (
    <dl className={`grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-6 ${cols[items.length] ?? "sm:grid-cols-4"}`}>
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-2 border-t border-border pt-6">
          <dt className="order-last text-body-m text-muted">{item.label}</dt>
          <dd
            className={`text-[2.75rem] leading-[1.1] font-medium tracking-[-0.02em] sm:text-[3.5rem] ${
              item.placeholder ? "text-muted" : "text-accent"
            }`}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
