import type { CSSProperties } from "react";
import { NodeCard } from "./NodeCard";

export type FlowStep = {
  /** "Stage 01" / "Step 01" (rendered uppercase). */
  label: string;
  title: string;
  /** Desktop description (Mono/S). */
  desc: string;
  /** Shorter description for the phone list. Defaults to `desc`. */
  descShort?: string;
  /** Accent pill on desktop / " · badge" after the label on phones, e.g. "human ✓". */
  badge?: string;
  /** Highlighted step (accent border/dot; the edge leading into it is accent too). */
  active?: boolean;
};

type StepFlowProps = {
  steps: FlowStep[];
  /** Accessible name of the list, e.g. "Pipeline stages". */
  ariaLabel: string;
  /** Cards per desktop row. Default: min(steps, 4). Extra rows snake back (row 2 runs right → left). */
  columns?: number;
  /** Desktop gap between cards = edge length in px at 1440 wide (scales down, min 32). Default 56. */
  gap?: number;
  /** Desktop gap between rows, px. Default 112. */
  rowGap?: number;
  /**
   * Layout below lg:
   * "cards" — the desktop cards stacked (AgroVision / Elite).
   * "trunk" — compact cards hanging off a vertical line (DataBridge).
   */
  mobile?: "cards" | "trunk";
  /**
   * Interactive mode (client components only): pass the selected index and a
   * handler and the desktop cards become toggle buttons (aria-pressed).
   * `selectedIndex` then decides which step is active.
   */
  selectedIndex?: number;
  onSelect?: (index: number) => void;
  /** id of the element the buttons control (aria-controls). */
  controls?: string;
};

const strokeOn = (on: boolean) => (on ? "border-accent" : "border-muted");
const fillOn = (on: boolean) => (on ? "bg-accent" : "bg-muted");

/** 9px connection port (bg fill, 1.5px ring), centred on its anchor point. */
function Port({ on, className }: { on: boolean; className: string }) {
  return (
    <span
      className={`absolute size-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] bg-bg ${strokeOn(on)} ${className}`}
    />
  );
}

/** Straight edge from one card side to the next card (desktop). */
function Edge({ toLeft, on }: { toLeft: boolean; on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-1/2 z-10 h-0 w-(--flow-gap) ${toLeft ? "right-full" : "left-full"}`}
    >
      <span className={`absolute inset-x-0 top-0 h-[1.5px] -translate-y-1/2 ${fillOn(on)}`} />
      <Port on={on} className="left-0 top-0" />
      <Port on={on} className="left-full top-0" />
    </span>
  );
}

/** U-turn from the end of one row to the start of the next (desktop). */
function Turn({ onLeft, rowGap, on }: { onLeft: boolean; rowGap: number; on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-1/2 z-10 w-[45px] ${onLeft ? "right-full" : "left-full"}`}
      style={{ height: `calc(100% + ${rowGap}px)` }}
    >
      <span
        className={`absolute inset-0 border-[1.5px] ${strokeOn(on)} ${
          onLeft
            ? "rounded-[45px_0_0_45px/50%_0_0_50%] border-r-0"
            : "rounded-[0_45px_45px_0/0_50%_50%_0] border-l-0"
        }`}
      />
      <Port on={on} className={`top-0 ${onLeft ? "left-full" : "left-0"}`} />
      <Port on={on} className={`top-full ${onLeft ? "left-full" : "left-0"}`} />
    </span>
  );
}

/**
 * "How it works" flow.
 * lg+: cards in a grid joined by edges with ports (like the hero graph).
 * Below lg: a vertical list (see `mobile`).
 */
export function StepFlow({
  steps,
  ariaLabel,
  columns,
  gap = 56,
  rowGap = 112,
  mobile = "cards",
  selectedIndex,
  onSelect,
  controls,
}: StepFlowProps) {
  const cols = columns ?? Math.min(steps.length, 4);
  const isActive = (i: number) => (selectedIndex !== undefined ? i === selectedIndex : !!steps[i]?.active);

  // The gap (= edge length) is exact at 1440px and shrinks with the viewport, never below 32px.
  const gridStyle = {
    "--flow-gap": `clamp(32px, ${((gap / 1440) * 100).toFixed(3)}vw, ${gap}px)`,
    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
    columnGap: "var(--flow-gap)",
    rowGap,
    gridAutoRows: "1fr",
  } as CSSProperties;

  return (
    <>
      {/* Desktop graph */}
      <ol aria-label={ariaLabel} className="hidden lg:grid" style={gridStyle}>
        {steps.map((step, i) => {
          const row = Math.floor(i / cols);
          const reversed = row % 2 === 1;
          const colIndex = i % cols;
          const column = reversed ? cols - colIndex : colIndex + 1;
          const hasNext = i < steps.length - 1;
          const nextSameRow = hasNext && Math.floor((i + 1) / cols) === row;
          const nextOn = hasNext && isActive(i + 1);
          return (
            <li key={step.label} className="relative" style={{ gridRow: row + 1, gridColumn: column }}>
              <NodeCard
                label={step.label}
                title={step.title}
                desc={step.desc}
                badge={step.badge}
                active={isActive(i)}
                as={onSelect ? "button" : "div"}
                onClick={onSelect ? () => onSelect(i) : undefined}
                pressed={onSelect ? i === selectedIndex : undefined}
                controls={onSelect ? controls : undefined}
              />
              {nextSameRow ? <Edge toLeft={reversed} on={nextOn} /> : null}
              {hasNext && !nextSameRow ? <Turn onLeft={reversed} rowGap={rowGap} on={nextOn} /> : null}
            </li>
          );
        })}
      </ol>

      {/* Phone / tablet list */}
      {mobile === "trunk" ? (
        <ol aria-label={ariaLabel} className="flex flex-col gap-[9px] pl-8 lg:hidden">
          {steps.map((step, i) => {
            const on = isActive(i);
            const first = i === 0;
            const last = i === steps.length - 1;
            return (
              <li key={step.label} className="relative">
                <span aria-hidden="true">
                  {/* trunk segment: joins this card's branch to its neighbours */}
                  <span
                    className="absolute -left-[21px] w-0.5 bg-muted"
                    style={{
                      top: first ? "50%" : "-5px",
                      bottom: last ? "50%" : "-5px",
                    }}
                  />
                  <span className="absolute -left-5 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-muted" />
                  <Port on={false} className="left-0 top-1/2" />
                </span>
                <div
                  className={`flex flex-col gap-1 rounded-node border bg-surface px-3.5 pb-3 pt-2.5 ${
                    on ? "border-accent" : "border-border"
                  }`}
                >
                  <span className={`text-mono-label ${on ? "text-accent" : "text-muted"}`}>
                    {step.label}
                    {step.badge ? <span className="normal-case"> · {step.badge}</span> : null}
                  </span>
                  <span className="text-heading-s text-text">{step.title}</span>
                  <span className="text-mono-m text-muted">{step.descShort ?? step.desc}</span>
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <ol aria-label={ariaLabel} className="flex flex-col gap-2.5 lg:hidden">
          {steps.map((step, i) => (
            <li key={step.label}>
              <NodeCard
                label={step.label}
                title={step.title}
                desc={step.descShort ?? step.desc}
                badge={step.badge}
                active={isActive(i)}
              />
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
