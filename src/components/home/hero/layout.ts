import type { Project } from "@/lib/projects";

/*
 * Geometry of the desktop pipeline graph, in Figma px relative to the graph
 * origin (hero x56, y300). Every value is multiplied by `--t` in CSS.
 *
 * The interactive states only change numbers (card centres, the source box,
 * edge end points), so they are all computed here once, on the server, and
 * written out as a small stylesheet keyed by the graph's `data-hl` attribute.
 * CSS transitions then move everything together: cards via `top`, edges via
 * the registered `--y0/--y1` properties, so edges always meet their ports.
 */

export type Slug = Project["slug"];
export type NodeId = "source" | Slug | "sink";
/** Which node is highlighted (hovered / focused / tapped). */
export type Hl = "rest" | NodeId;

export const SLUGS: Slug[] = ["databridge-ai", "agrovision", "elite-cloak-room"];
export const STATES: Hl[] = ["rest", "source", ...SLUGS, "sink"];

export const T = "var(--t)";
const FREE = `(100% - 895 * ${T})`;
export const GAP1 = `(0.40185 * ${FREE})`;
export const GAP2 = `(0.59815 * ${FREE})`;
export const TR_L = `(250 * ${T} + ${GAP1})`;
export const TR_R = `(${TR_L} + 340 * ${T})`;
export const SINK_L = `(100% - 305 * ${T})`;

export const CARD_H = 107; // resting transform card
export const OPEN_H = 216; // hovered transform card (with mini preview)
const COL_GAP = 40;
const COL_CENTRE = 226;
export const SINK_Y = 224;

/** Source box: resting, and expanded into the "about me" card (hero x40 y296, 320×448). */
export const SOURCE_REST = { x: 0, w: 250, cy: 231 };
export const SOURCE_OPEN = { x: -16, w: 320, cy: 220, h: 448 };

/** Centre y of each transform card. The column keeps its order and 40px gaps around one centre line. */
export function columnCentres(open: Hl): Record<Slug, number> {
  const hs = SLUGS.map((s) => (s === open ? OPEN_H : CARD_H));
  let top = COL_CENTRE - (hs.reduce((a, b) => a + b, 0) + COL_GAP * (hs.length - 1)) / 2;
  const out = {} as Record<Slug, number>;
  SLUGS.forEach((s, i) => {
    out[s] = top + hs[i] / 2;
    top += hs[i] + COL_GAP;
  });
  return out;
}

export type EdgeDef = { id: string; from: NodeId; to: NodeId; side: "in" | "out"; slug: Slug };

export const EDGES: EdgeDef[] = [
  ...SLUGS.map((s): EdgeDef => ({ id: `in-${s}`, from: "source", to: s, side: "in", slug: s })),
  ...SLUGS.map((s): EdgeDef => ({ id: `out-${s}`, from: s, to: "sink", side: "out", slug: s })),
];

/** Figma bezier: control points at a fraction of the gap width (0.862 in, 0.579 out). */
export function edgePaths(side: "in" | "out") {
  const a = side === "in" ? 0.862 : 0.579;
  const b = +(1 - a).toFixed(3);
  return {
    down: `M 0 0 C ${a} 0 ${b} 1 1 1`,
    up: `M 0 1 C ${a} 1 ${b} 0 1 0`,
  };
}

const sourceBox = (hl: Hl) => (hl === "source" ? SOURCE_OPEN : SOURCE_REST);

export function edgeGeometry(e: EdgeDef, hl: Hl) {
  const col = columnCentres(hl);
  const src = sourceBox(hl);
  if (e.side === "in") {
    return { x0: `calc(${src.x + src.w} * ${T})`, x1: `calc(${TR_L})`, y0: src.cy, y1: col[e.slug] };
  }
  return { x0: `calc(${TR_R})`, x1: `calc(${SINK_L})`, y0: col[e.slug], y1: SINK_Y };
}

/** Edges drawn in accent (with packets) in a state. */
export function onEdges(hl: Hl): string[] {
  if (hl === "source") return SLUGS.map((s) => `in-${s}`);
  if (hl === "rest" || hl === "sink") return ["in-databridge-ai", "out-databridge-ai"];
  return [`in-${hl}`, `out-${hl}`];
}

/** Nodes dimmed to 25% in a state. */
export function dimmed(hl: Hl): NodeId[] {
  if (hl === "source") return [...SLUGS, "sink"];
  if (hl === "rest" || hl === "sink") return [];
  return SLUGS.filter((s) => s !== hl);
}

export const dimsHero = (hl: Hl) => hl !== "rest" && hl !== "sink";

const PKT = 130;
const EASE = "0.25s cubic-bezier(0, 0, 0.2, 1)";

const r = (n: number) => +n.toFixed(2);

/** The whole state stylesheet (≈5 KB, server-rendered, no client JS). */
export function graphCss(): string {
  const out: string[] = [
    `@property --y0 { syntax: "<number>"; inherits: true; initial-value: 0; }`,
    `@property --y1 { syntax: "<number>"; inherits: true; initial-value: 0; }`,
    // Edge: a stretched SVG from (x0, y0) to (x1, y1); the up/down variant fades at the crossing.
    `.pg [data-edge] { position: absolute; inset: 0; color: var(--text-muted); transition: --y0 ${EASE}, --y1 ${EASE}, color ${EASE}; }`,
    `.pg [data-edge] > svg { position: absolute; overflow: visible; left: var(--x0); width: calc(var(--x1) - var(--x0)); top: calc(min(var(--y0), var(--y1)) * ${T}); height: calc(max(var(--y1) - var(--y0), var(--y0) - var(--y1), 0.01) * ${T}); transition: left ${EASE}, width ${EASE}; }`,
    `.pg [data-dir="down"] { opacity: clamp(0, (var(--y1) - var(--y0)) * 1000, 1); }`,
    `.pg [data-dir="up"] { opacity: clamp(0, (var(--y0) - var(--y1)) * 1000, 1); }`,
    `.pg [data-port] { z-index: 11; transition: left ${EASE}; }`,
    `.pg [data-port="a"] { left: var(--x0); top: calc(var(--y0) * ${T}); }`,
    `.pg [data-port="b"] { left: var(--x1); top: calc(var(--y1) * ${T}); }`,
    // Packets: zero-length round dashes. With non-scaling strokes the dash pattern is in screen
    // px, so one fixed spacing gives ~2 dots per edge, travelling ≈37px/s source → sink.
    `.pg .pkt { display: none; stroke-dasharray: 0 ${PKT}; animation: pg-packet 3.5s linear infinite; }`,
    `@keyframes pg-packet { from { stroke-dashoffset: ${PKT * 0.6}; } to { stroke-dashoffset: ${-PKT * 0.4}; } }`,
    `@media (prefers-reduced-motion: reduce) { .pg .pkt { animation: none; } }`,
    // Nodes
    `.pg [data-slot] { transition: top ${EASE}, left ${EASE}, width ${EASE}, opacity ${EASE}; }`,
    `.pg [data-slot="source"] { --sx: ${SOURCE_REST.x}; --sw: ${SOURCE_REST.w}; --cy: ${SOURCE_REST.cy}; }`,
    `.pg [data-slot="sink"] { --cy: ${SINK_Y}; }`,
    `.pg[data-hl="source"] [data-slot="source"] { --sx: ${SOURCE_OPEN.x}; --sw: ${SOURCE_OPEN.w}; --cy: ${SOURCE_OPEN.cy}; }`,
    `@media (min-width: 1024px) { .pg[data-hl="source"] [data-node="source"] { min-height: calc(${SOURCE_OPEN.h} * ${T}); } }`,
    // "open ↵" (pointer) vs "tap again ↵" (touch) hint in the open card's label row
    `[data-open] .hint-open { display: inline; } .pg[data-tap] .hint-open { display: none; } .pg[data-tap] [data-open] .hint-tap { display: inline; }`,
  ];

  for (const hl of STATES) {
    // Positions default to rest (no attribute needed); colours are scoped to the state itself.
    const sel = hl === "rest" ? ".pg" : `.pg[data-hl="${hl}"]`;
    const csel = `.pg[data-hl="${hl}"]`;
    const col = columnCentres(hl);
    for (const s of SLUGS) out.push(`${sel} [data-slot="${s}"] { --cy: ${r(col[s])}; }`);
    for (const e of EDGES) {
      const g = edgeGeometry(e, hl);
      out.push(`${sel} [data-edge="${e.id}"] { --x0: ${g.x0}; --x1: ${g.x1}; --y0: ${r(g.y0)}; --y1: ${r(g.y1)}; }`);
    }
    const on = onEdges(hl).map((id) => `${csel} [data-edge="${id}"]`);
    out.push(`${on.join(", ")} { color: var(--accent); }`);
    out.push(`${on.map((s) => `${s} .pkt`).join(", ")} { display: inline; }`);
    out.push(`${on.map((s) => `${s} [data-port]`).join(", ")} { z-index: 10; }`);
    const dim = dimmed(hl);
    if (dim.length) {
      out.push(
        `@media (min-width: 1024px) { ${dim.map((n) => `${sel} [data-slot="${n}"]`).join(", ")} { opacity: 0.25; } }`,
      );
    }
  }
  // Sink: its incoming edges brighten slightly, no layout change.
  out.push(
    `.pg[data-hl="sink"] [data-edge^="out-"]:not([data-edge="out-databridge-ai"]) { color: color-mix(in oklab, var(--text-muted) 50%, var(--text)); }`,
  );
  return out.join("\n");
}
