/*
 * Hero actions that have no public URL yet.
 * They look like the outlined case-study pills, but they are plain text, not
 * links: nothing to click, nothing to focus, and screen readers hear
 * "(coming soon)". Swap a pill for a real <CaseHero> action once its URL exists.
 */

// Same look as the outlined pill (src/components/ui/pill), minus the hover
// state, so a pill that isn't a link never looks clickable.
const pill =
  "inline-flex h-11 cursor-default items-center justify-center gap-2 whitespace-nowrap rounded-full border border-border px-5 text-mono-m text-text";

export function ComingSoonActions({ labels }: { labels: string[] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {labels.map((label) => (
        <li key={label}>
          <span className={pill}>
            {label}
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (coming soon)</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
