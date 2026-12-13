import type { CSSProperties } from "react";
import { caseStudyHref, projects, type Project } from "@/lib/projects";
import { GraphNode, type NodeId } from "./GraphNode";

/*
 * Hero pipeline graph: SOURCE → 3 TRANSFORMs → SINK.
 *
 * Mobile (<lg): a vertical list with an accent "trunk" line and short branches.
 * Desktop (lg+): nodes are absolutely placed on the Figma grid.
 *
 * Desktop scaling (1024–1440):
 *   --t   = clamp(0.82px, graphWidth / 1328, 1px)  → sizes, text and every y value
 *   free  = 100% − 895·t                            → horizontal room left between nodes
 *   gaps  = 40.185% / 59.815% of `free`             → source→transform / transform→sink
 * At 1440 (graph 1328 wide) this is the exact Figma layout; below it the gaps
 * shrink faster than the cards so text stays readable and nothing overflows.
 * Edges are SVGs stretched into their gap (preserveAspectRatio="none" +
 * non-scaling strokes), so the Figma bezier paths are used as-is.
 */

const T = "var(--t)";
const FREE = `(100% - 895 * ${T})`;
const SRC_R = `(250 * ${T})`;
const GAP1 = `(0.40185 * ${FREE})`;
const GAP2 = `(0.59815 * ${FREE})`;
const TR_L = `(${SRC_R} + ${GAP1})`;
const TR_R = `(${TR_L} + 340 * ${T})`;
const SINK_L = `(100% - 305 * ${T})`;

const y = (v: number) => `calc(${v} * ${T})`;

/** Desktop placement of each node, in Figma px relative to the graph origin (hero x56, y300). */
const SOURCE_Y = 231; // port / vertical centre
const SINK_Y = 224;
const TRANSFORM_Y: Record<Project["slug"], number> = {
  "databridge-ai": 79,
  agrovision: 226,
  "elite-cloak-room": 373,
};

type Edge = {
  id: string;
  from: NodeId;
  to: NodeId;
  /** "in": source → transform gap, "out": transform → sink gap */
  side: "in" | "out";
  /** Figma edge box top (graph px) and height */
  top: number;
  h: number;
  /** Path start / end y inside the box */
  y0: number;
  y1: number;
  d: string;
  active?: boolean;
};

// Exact Figma paths (each relative to its own 174×h or 259×h box).
const EDGES: Edge[] = [
  { id: "src-db", from: "source", to: "databridge-ai", side: "in", top: 79, h: 152.5, y0: 152.5, y1: 0, d: "M 0 152.5 C 150 152.5 24 0 174 0", active: true },
  { id: "src-agro", from: "source", to: "agrovision", side: "in", top: 226, h: 5.5, y0: 5.5, y1: 0, d: "M 0 5.5 C 150 5.5 24 0 174 0" },
  { id: "src-elite", from: "source", to: "elite-cloak-room", side: "in", top: 231, h: 141.5, y0: 0, y1: 141.5, d: "M 0 0 C 150 0 24 141.5 174 141.5" },
  { id: "db-sink", from: "databridge-ai", to: "sink", side: "out", top: 79, h: 145, y0: 0, y1: 145, d: "M 0 0 C 150 0 109 145 259 145", active: true },
  { id: "agro-sink", from: "agrovision", to: "sink", side: "out", top: 224, h: 2, y0: 2, y1: 0, d: "M 0 2 C 150 2 109 0 259 0" },
  { id: "elite-sink", from: "elite-cloak-room", to: "sink", side: "out", top: 224, h: 149, y0: 149, y1: 0, d: "M 0 149 C 150 149 109 0 259 0" },
];

// Packets: a zero-length dash with a round cap is a dot; pathLength=100 makes
// "0 50" two dots per edge. Animating the dash offset moves them source → sink.
const PACKET_CSS = `
.pipeline-packet { stroke-dashoffset: -25; animation: pipeline-packet 7s linear infinite; }
@keyframes pipeline-packet { from { stroke-dashoffset: -25; } to { stroke-dashoffset: -125; } }
@media (prefers-reduced-motion: reduce) { .pipeline-packet { animation: none; } }
`;

function vars(v: Record<string, string>) {
  return v as CSSProperties;
}

function DesktopEdges() {
  // Muted ports are painted last so shared ports (source / sink) read neutral, as in Figma.
  const ordered = [...EDGES].sort((a, b) => Number(!!b.active) - Number(!!a.active));
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      <style>{PACKET_CSS}</style>
      {EDGES.map((e) => {
        const w = e.side === "in" ? 174 : 259;
        return (
          <svg
            key={e.id}
            data-edge={e.id}
            data-from={e.from}
            data-to={e.to}
            data-active={e.active || undefined}
            viewBox={`0 0 ${w} ${e.h}`}
            preserveAspectRatio="none"
            className={`absolute overflow-visible ${e.active ? "text-accent" : "text-muted"}`}
            style={{
              left: `calc(${e.side === "in" ? SRC_R : TR_R})`,
              width: `calc(${e.side === "in" ? GAP1 : GAP2})`,
              top: y(e.top),
              height: y(e.h),
            }}
          >
            <path
              d={e.d}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
            {e.active ? (
              <path
                d={e.d}
                className="pipeline-packet"
                fill="none"
                stroke="currentColor"
                strokeWidth={6}
                strokeLinecap="round"
                strokeDasharray="0 50"
                pathLength={100}
                vectorEffect="non-scaling-stroke"
              />
            ) : null}
          </svg>
        );
      })}
      {ordered.flatMap((e) => {
        const color = e.active ? "border-accent" : "border-muted";
        const ends = [
          { x: e.side === "in" ? SRC_R : TR_R, yy: e.top + e.y0 },
          { x: e.side === "in" ? TR_L : SINK_L, yy: e.top + e.y1 },
        ];
        return ends.map((p, i) => (
          <span
            key={`${e.id}-${i}`}
            className={`absolute z-10 size-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] bg-bg ${color}`}
            style={{ left: `calc(${p.x})`, top: y(p.yy) }}
          />
        ));
      })}
    </div>
  );
}

/** Mobile trunk segment + branch + port for one transform card. */
function MobileBranch({ active }: { active: boolean }) {
  return (
    <span aria-hidden="true" className="lg:hidden">
      <span className="absolute -bottom-6 -top-6 left-[11.25px] w-[1.5px] bg-accent" />
      <span
        className={`absolute left-3 top-[47px] h-[1.5px] w-5 -translate-y-1/2 ${
          active ? "bg-accent" : "bg-muted"
        }`}
      />
      <span
        className={`absolute left-8 top-[47px] z-10 size-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] bg-bg ${
          active ? "border-accent" : "border-muted"
        }`}
      />
    </span>
  );
}

const placed = "lg:absolute lg:left-(--x) lg:top-(--y) lg:w-(--w) lg:-translate-y-1/2";

export function PipelineGraph() {
  return (
    <nav
      aria-label="Projects pipeline"
      className="@container mt-6 [--t:clamp(0.82px,calc(100cqw/1328),1px)] lg:mt-[calc(70*var(--t))]"
    >
      <div className="relative lg:h-[calc(440*var(--t))]">
        <DesktopEdges />
        <ol className="flex flex-col gap-3 lg:block">
          <li
            className={`mb-3 lg:mb-0 ${placed}`}
            style={vars({ "--x": "0px", "--y": y(SOURCE_Y), "--w": `calc(${SRC_R})` })}
          >
            <GraphNode
              id="source"
              href="/about/"
              label="Source"
              title="Suraj Singh"
              desc={
                <>
                  <span className="block">Software developer · LPU 2026</span>
                  <span className="hidden lg:block">Web · Data · AI/ML · Security</span>
                </>
              }
              corner={
                // eslint-disable-next-line @next/next/no-img-element -- static export, images are unoptimized
                <img
                  src="/images/suraj.webp"
                  alt="Suraj Singh"
                  width={44}
                  height={44}
                  className="absolute right-3.5 top-3 size-11 rounded-full border-2 border-border object-cover lg:right-[calc(14*var(--t))] lg:top-[calc(12*var(--t))] lg:size-[calc(44*var(--t))]"
                />
              }
            />
          </li>
          {projects.map((p) => {
            const active = !!p.featured;
            return (
              <li
                key={p.slug}
                className={`relative pl-8 lg:pl-0 ${placed}`}
                style={vars({
                  "--x": `calc(${TR_L})`,
                  "--y": y(TRANSFORM_Y[p.slug]),
                  "--w": `calc(340 * ${T})`,
                })}
              >
                <MobileBranch active={active} />
                <GraphNode
                  id={p.slug}
                  href={caseStudyHref(p.slug)}
                  label={`Transform · ${p.nodeLabel}`}
                  title={p.name}
                  desc={p.nodeDesc}
                  active={active}
                />
              </li>
            );
          })}
          <li
            className={`mt-3 lg:mt-0 ${placed}`}
            style={vars({ "--x": `calc(${SINK_L})`, "--y": y(SINK_Y), "--w": `calc(305 * ${T})` })}
          >
            <GraphNode
              id="sink"
              href="#contact"
              label="Sink"
              title="Let’s build something useful"
              desc="email · linkedin · github · resume"
            />
          </li>
        </ol>
      </div>
    </nav>
  );
}
