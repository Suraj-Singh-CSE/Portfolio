export type Decision = {
  title: string;
  /** Desktop body (muted). */
  body: string;
  /** Shorter phone body. Defaults to `body`. */
  bodyShort?: string;
  /** "trade-off: …" line in accent (mono on sm+, sans on phones). Optional. */
  tradeoff?: string;
  tradeoffShort?: string;
};

const cols: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "lg:grid-cols-3",
};

/**
 * Numbered decision cards ("01", "02", …), equal height, one row on desktop.
 * Phones: stacked, no number, shorter copy. Titles are <h3>.
 */
export function DecisionCards({ items }: { items: Decision[] }) {
  return (
    <ol className={`grid grid-cols-1 gap-5 sm:gap-6 ${cols[items.length] ?? "lg:grid-cols-3"}`}>
      {items.map((item, i) => (
        <li
          key={item.title}
          className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-4 sm:gap-4 sm:rounded-2xl sm:p-7"
        >
          <p aria-hidden="true" className="hidden font-mono text-[11px] leading-[1.4] text-accent sm:block">
            {String(i + 1).padStart(2, "0")}
          </p>
          <h3 className="text-heading-s sm:text-heading-m">{item.title}</h3>
          <p className="text-body-m text-muted">
            {item.bodyShort !== undefined ? (
              <>
                <span className="sm:hidden">{item.bodyShort}</span>
                <span className="hidden sm:inline">{item.body}</span>
              </>
            ) : (
              item.body
            )}
          </p>
          {item.tradeoff ? (
            <p className="text-body-m text-accent sm:font-mono sm:text-[11px] sm:leading-[1.4]">
              {item.tradeoffShort !== undefined ? (
                <>
                  <span className="sm:hidden">{item.tradeoffShort}</span>
                  <span className="hidden sm:inline">{item.tradeoff}</span>
                </>
              ) : (
                item.tradeoff
              )}
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
