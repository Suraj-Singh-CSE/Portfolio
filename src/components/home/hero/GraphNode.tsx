import Link from "next/link";
import type { ReactNode } from "react";
import type { NodeId } from "./layout";

export type { NodeId };

type GraphNodeProps = {
  /** Stable id, rendered as `data-node` (the graph controller keys hover/focus/tap on it). */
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
  /** Transform nodes: mini preview revealed when the node is open (hover / focus / first tap). */
  preview?: ReactNode;
  /** Source node: the "about me" card it expands into on desktop. */
  about?: ReactNode;
};

/*
 * One card in the pipeline graph. Mobile uses the normal type scale;
 * from `lg` up every size is multiplied by `--t` (1px at the full 1440
 * design, a little smaller down to 1024) which PipelineGraph defines.
 *
 * The graph controller sets `data-open` on the card that is hovered,
 * focused or tapped; every open style below hangs off that attribute,
 * so the card also looks right when it is cloned for the zoom.
 */
export function GraphNode({ id, href, label, title, desc, active = false, corner, preview, about }: GraphNodeProps) {
  const isSink = id === "sink";
  const openBorder = preview
    ? "data-open:border-accent data-open:shadow-[inset_0_0_0_0.5px_var(--accent),0_0_40px_color-mix(in_oklab,var(--accent)_20%,transparent)]"
    : about
      ? "lg:data-open:border-accent lg:data-open:shadow-[inset_0_0_0_0.5px_var(--accent),0_0_40px_color-mix(in_oklab,var(--accent)_20%,transparent)]"
      : isSink
        ? "data-open:border-accent-line"
        : "";
  return (
    <Link
      href={href}
      data-node={id}
      data-active={active || undefined}
      className={`group/node relative block rounded-node border bg-surface px-4 pb-4 pt-3.5 transition-[border-color,box-shadow] duration-250 ease-out lg:px-[calc(16*var(--t))] lg:pb-[calc(16*var(--t))] lg:pt-[calc(14*var(--t))] ${
        active ? "border-accent" : "border-border"
      } ${openBorder} ${about ? "lg:overflow-hidden lg:transition-[border-color,box-shadow,min-height]" : ""}`}
    >
      <span
        className={`flex flex-col gap-1.5 lg:gap-[calc(10*var(--t))] ${
          about ? "transition-opacity duration-150 ease-out lg:group-data-open/node:opacity-0" : ""
        }`}
      >
        <span className="flex items-center gap-2 text-mono-label text-muted lg:gap-[calc(8*var(--t))] lg:text-[length:calc(11*var(--t))]">
          <span
            aria-hidden="true"
            className={`size-1.5 shrink-0 rounded-full ${active ? "bg-accent" : "bg-muted"} ${
              preview ? "group-data-open/node:bg-accent" : ""
            }`}
          />
          {label}
          {preview ? <Hint className="hidden lg:inline" /> : null}
        </span>
        <span className="flex items-center text-heading-s text-text lg:text-[length:calc(20*var(--t))]">
          {title}
          {/* On phones the label row is too narrow for the hint, so it sits beside the title. */}
          {preview ? <Hint className="lg:hidden" /> : null}
        </span>
        <span className="text-mono-m text-muted lg:text-[length:calc(11*var(--t))]">{desc}</span>
        {corner}
      </span>
      {preview ? (
        <span
          aria-hidden="true"
          className="block h-0 overflow-hidden opacity-0 transition-[height,opacity] duration-250 ease-out group-data-open/node:h-[calc(108*var(--u))] group-data-open/node:opacity-100"
        >
          <span className="block pt-[calc(10*var(--u))]">{preview}</span>
        </span>
      ) : null}
      {about}
    </Link>
  );
}

/** "open ↵" (pointer) / "tap again ↵" (touch); which one shows is decided by the graph stylesheet. */
function Hint({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`ml-auto whitespace-nowrap pl-2 font-mono text-[11px] leading-[1.4] font-normal normal-case tracking-normal text-accent lg:text-[length:calc(11*var(--t))] ${className}`}
    >
      <span className="hint-open hidden">open ↵</span>
      <span className="hint-tap hidden">tap again ↵</span>
    </span>
  );
}
