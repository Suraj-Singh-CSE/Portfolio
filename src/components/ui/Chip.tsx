import type { ReactNode } from "react";

// Small pill used for tech tags (Mono/S, muted, 1px border).
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border px-2.5 py-[5px] font-mono text-[11px] leading-[1.4] text-muted">
      {children}
    </span>
  );
}
