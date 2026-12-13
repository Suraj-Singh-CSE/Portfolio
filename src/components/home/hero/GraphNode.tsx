import Link from "next/link";
import type { ReactNode } from "react";

export type NodeId = "source" | "databridge-ai" | "agrovision" | "elite-cloak-room" | "sink";

type GraphNodeProps = {
  /** Stable id, rendered as `data-node` (hook for hover previews later). */
  id: NodeId;
  href: string;
  /** Mono label, e.g. "SOURCE" or "TRANSFORM · FEATURED" (rendered uppercase). */
  label: string;
  title: string;
  /** Mono description. Pass extra lines as block spans. */
  desc: ReactNode;
  /** Featured / highlighted node: accent border + accent dot. */
  active?: boolean;
  /** Optional element pinned to the top-right corner (the source photo). */
  corner?: ReactNode;
};

/*
 * One card in the pipeline graph. Mobile uses the normal type scale;
 * from `lg` up every size is multiplied by `--t` (1px at the full 1440
 * design, a little smaller down to 1024) which PipelineGraph defines.
 */
export function GraphNode({ id, href, label, title, desc, active = false, corner }: GraphNodeProps) {
  return (
    <Link
      href={href}
      data-node={id}
      data-active={active || undefined}
      className={`group/node relative flex flex-col gap-1.5 rounded-node border bg-surface px-4 pb-4 pt-3.5 transition-colors lg:gap-[calc(10*var(--t))] lg:px-[calc(16*var(--t))] lg:pb-[calc(16*var(--t))] lg:pt-[calc(14*var(--t))] ${
        active ? "border-accent" : "border-border"
      }`}
    >
      <span className="flex items-center gap-2 text-mono-label text-muted lg:gap-[calc(8*var(--t))] lg:text-[length:calc(11*var(--t))]">
        <span
          aria-hidden="true"
          className={`size-1.5 shrink-0 rounded-full ${active ? "bg-accent" : "bg-muted"}`}
        />
        {label}
      </span>
      <span className="text-heading-s text-text lg:text-[length:calc(20*var(--t))]">{title}</span>
      <span className="text-mono-m text-muted lg:text-[length:calc(11*var(--t))]">{desc}</span>
      {corner}
    </Link>
  );
}
