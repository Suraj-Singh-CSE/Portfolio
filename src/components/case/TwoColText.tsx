import type { ReactNode } from "react";

/** Body paragraph for case-study copy (17px). `muted` for the quieter follow-up line. */
export function CaseText({ children, muted = false }: { children: ReactNode; muted?: boolean }) {
  return <p className={`text-body-m sm:text-body-l ${muted ? "text-muted" : "text-text"}`}>{children}</p>;
}

/**
 * Two text columns (AgroVision / Elite "Problem"): 600px each, 64px apart, max 1264px.
 * Phones/tablets: stacked, 20px apart. Pass strings or <CaseText> nodes.
 */
export function TwoColText({ left, right }: { left: ReactNode; right: ReactNode }) {
  const wrap = (node: ReactNode) => (typeof node === "string" ? <CaseText>{node}</CaseText> : node);
  return (
    <div className="grid max-w-[1264px] grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-16">
      <div className="flex flex-col gap-5">{wrap(left)}</div>
      <div className="flex flex-col gap-5">{wrap(right)}</div>
    </div>
  );
}
