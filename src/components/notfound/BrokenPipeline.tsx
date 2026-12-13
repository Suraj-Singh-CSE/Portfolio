import { NodeCard } from "@/components/case";
import { RequestedPath } from "./RequestedPath";

/*
 * The "broken pipeline" drawing on the 404 page: a SOURCE card ("You are here"),
 * a short solid edge, a "× ×" break, a dashed edge and a dashed "NODE NOT FOUND" box.
 * Vertical below xl (phones, tablets and small laptops), horizontal from xl.
 * Purely decorative — the page text carries the same information for screen readers.
 */

const breakMark = "fill-muted font-mono motion-safe:animate-pulse";

/** Port circle drawn on top of a card edge. */
function Port({ cx, cy }: { cx: number; cy: number }) {
  return <circle cx={cx} cy={cy} r={3.75} strokeWidth={1.5} className="fill-bg stroke-muted" />;
}

/** Horizontal edge (xl+): 40px solid · 24px break · 40px dashed. */
function EdgeHorizontal() {
  return (
    <svg
      width={104}
      height={18}
      viewBox="0 0 104 18"
      overflow="visible"
      className="relative z-10 hidden self-center xl:block"
      aria-hidden="true"
      focusable="false"
    >
      <line x1={0} y1={9} x2={40} y2={9} strokeWidth={1.5} className="stroke-muted" />
      <line x1={64} y1={9} x2={104} y2={9} strokeWidth={1.5} strokeDasharray="4 4" className="stroke-muted" />
      <text x={52} y={13.5} textAnchor="middle" fontSize={13} className={breakMark}>
        × ×
      </text>
      <Port cx={0} cy={9} />
      <Port cx={104} cy={9} />
    </svg>
  );
}

/** Vertical edge (below xl): 22px solid · 12px break · 24px dashed, 28.5px in from the left. */
function EdgeVertical() {
  return (
    <svg
      width={72}
      height={58}
      viewBox="0 0 72 58"
      overflow="visible"
      className="relative z-10 block shrink-0 xl:hidden"
      aria-hidden="true"
      focusable="false"
    >
      <line x1={28.5} y1={0} x2={28.5} y2={22} strokeWidth={1.5} className="stroke-muted" />
      <line x1={28.5} y1={34} x2={28.5} y2={58} strokeWidth={1.5} strokeDasharray="4 4" className="stroke-muted" />
      <text x={40} y={33} fontSize={11} className={breakMark}>
        × ×
      </text>
      <Port cx={28.5} cy={0} />
      <Port cx={28.5} cy={58} />
    </svg>
  );
}

/** The missing target: dashed outline (6/5 dash, like Figma), muted text. */
function MissingNode() {
  return (
    <div className="relative flex min-w-0 flex-col gap-[7px] rounded-node p-4 text-muted">
      <svg className="pointer-events-none absolute inset-[0.75px] h-[calc(100%-1.5px)] w-[calc(100%-1.5px)] overflow-visible" aria-hidden="true" focusable="false">
        <rect
          width="100%"
          height="100%"
          rx={9.25}
          fill="none"
          strokeWidth={1.5}
          strokeDasharray="6 5"
          className="stroke-muted"
        />
      </svg>
      <span className="text-mono-label">Node not found</span>
      <span className="text-heading-m">404</span>
    </div>
  );
}

export function BrokenPipeline({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex flex-col xl:grid xl:grid-cols-[minmax(0,1fr)_104px_minmax(0,1fr)] ${className}`}>
      <div className="min-w-0">
        <NodeCard
          label="Source"
          title="You are here"
          desc={
            <span className="block truncate">
              requested: <RequestedPath />
            </span>
          }
        />
      </div>
      <EdgeVertical />
      <EdgeHorizontal />
      <MissingNode />
    </div>
  );
}
