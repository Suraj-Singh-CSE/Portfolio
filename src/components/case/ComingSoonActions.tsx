/**
 * Hero actions whose destinations are not published yet. They keep the outlined
 * pill look from the design but are plain text, not links: nothing to click,
 * nothing in the tab order, and screen readers hear "(coming soon)".
 * Swap for CaseHero `actions` once real URLs exist.
 */
export function ComingSoonActions({ labels }: { labels: string[] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {labels.map((label) => (
        <li key={label}>
          <span className="inline-flex h-11 cursor-default select-none items-center justify-center gap-2 whitespace-nowrap rounded-full border border-border px-5 text-mono-m text-muted">
            {label}
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (coming soon)</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
