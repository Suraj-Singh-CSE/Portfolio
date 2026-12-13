import Link from "next/link";
import { caseContainer } from "./shared";

/**
 * Footer row: "NEXT PROJECT / AgroVision →" on the left,
 * "OR / ← back to home" on the right (sm+ only).
 */
export function NextProject({ name, href }: { name: string; href: string }) {
  return (
    <nav aria-label="Next project" className="border-t border-border">
      <div className={`${caseContainer} flex items-end justify-between gap-6 py-12 sm:py-20`}>
        <div className="flex flex-col gap-3 sm:gap-2">
          <p className="text-mono-label text-muted">Next project</p>
          <Link
            href={href}
            className="text-[1.875rem] leading-[1.15] font-medium tracking-[-0.01em] text-text transition-colors hover:text-accent motion-reduce:transition-none sm:text-display-l"
          >
            {name}
            <span aria-hidden="true"> →</span>
          </Link>
        </div>
        <div className="hidden flex-col items-end gap-2 pb-[11px] sm:flex">
          <p aria-hidden="true" className="text-mono-label text-muted">
            or
          </p>
          <Link href="/" className="text-mono-m text-accent">
            <span aria-hidden="true">← </span>back to home
          </Link>
        </div>
      </div>
    </nav>
  );
}
