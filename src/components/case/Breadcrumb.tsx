import Link from "next/link";
import { caseContainer } from "./shared";

export type Crumb = { label: string; href?: string };

/**
 * "← home / work / databridge-ai" trail at the top of a case study.
 * Items with an href are links; the last item is the current page.
 */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className={`${caseContainer} pt-6 md:pt-7`}>
      <ol className="flex flex-wrap items-center text-mono-m text-muted">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center">
              {i > 0 ? (
                <span aria-hidden="true" className="px-2 md:px-3">
                  /
                </span>
              ) : null}
              {item.href && !last ? (
                <Link href={item.href} className="transition-colors hover:text-text motion-reduce:transition-none">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={last ? "page" : undefined}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
