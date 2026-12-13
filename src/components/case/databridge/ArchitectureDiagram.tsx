import { NodeCard } from "../NodeCard";

// Positions come straight from the 1328 × 380 Figma frame.
const W = 1328;
const pct = (x: number) => `${(x / W) * 100}%`;

type ArchNode = { label: string; title: string; desc: string; x: number; y: number; active?: boolean };

const nodes: ArchNode[] = [
  { label: "Client", title: "React app", desc: "TypeScript · Tailwind · shadcn", x: 40, y: 150 },
  { label: "API", title: "Node / Express", desc: "auth · uploads · REST", x: 360, y: 150, active: true },
  { label: "Database", title: "MongoDB Atlas", desc: "sources · mappings · golden records", x: 700, y: 40 },
  { label: "ML service", title: "FastAPI (Python)", desc: "profiling · matching", x: 700, y: 250 },
  { label: "Workers", title: "Celery jobs", desc: "long-running tasks", x: 1040, y: 250 },
  { label: "LLM", title: "Gemini API", desc: "mapping · SQL agent · RAG", x: 1040, y: 40 },
];

const NODE_W = 248;

const edges = [
  { d: "M288 202 L360 202", on: true },
  { d: "M608 202 C654 202 654 99 700 99", on: false },
  { d: "M608 202 C654 202 654 302 700 302", on: true },
  { d: "M948 302 L1040 302", on: false },
  { d: "M948 302 C994 302 994 92 1040 92", on: false },
];

const ports = [
  { x: 288, y: 202, on: true },
  { x: 360, y: 202, on: true },
  { x: 608, y: 202, on: true },
  { x: 700, y: 99, on: false },
  { x: 700, y: 302, on: true },
  { x: 948, y: 302, on: false },
  { x: 1040, y: 302, on: false },
  { x: 1040, y: 92, on: false },
];

const footnote = "hosted on Render (free) · database on MongoDB Atlas (free)";

export function ArchitectureDiagram() {
  return (
    <>
      {/* Desktop: node diagram */}
      <div className="relative hidden h-[380px] rounded-2xl border border-border bg-sunken xl:block">
        <svg
          aria-hidden="true"
          className="absolute inset-0 size-full"
          viewBox={`0 0 ${W} 380`}
          preserveAspectRatio="none"
          fill="none"
        >
          {edges.map((e) => (
            <path
              key={e.d}
              d={e.d}
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              className={e.on ? "stroke-accent" : "stroke-muted"}
            />
          ))}
        </svg>
        <ul aria-label="System parts">
          {nodes.map((n) => (
            <li key={n.title} className="absolute" style={{ left: pct(n.x), top: n.y, width: pct(NODE_W) }}>
              <NodeCard label={n.label} title={n.title} desc={n.desc} active={n.active} />
            </li>
          ))}
        </ul>
        <span aria-hidden="true">
          {ports.map((p) => (
            <span
              key={`${p.x}-${p.y}`}
              className={`absolute z-10 size-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] bg-bg ${
                p.on ? "border-accent" : "border-muted"
              }`}
              style={{ left: pct(p.x), top: p.y }}
            />
          ))}
        </span>
        <p className="absolute font-mono text-[11px] leading-[1.4] text-muted" style={{ left: pct(40), top: 346 }}>
          {footnote}
        </p>
      </div>

      {/* Phones / tablets / small laptops: cards in a grid, no edges */}
      <div className="flex flex-col gap-3 xl:hidden">
        <ul aria-label="System parts" className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {nodes.map((n) => (
            <li key={n.title}>
              <NodeCard label={n.label} title={n.title} desc={n.desc} active={n.active} />
            </li>
          ))}
        </ul>
        <p className="font-mono text-[11px] leading-[1.4] text-muted">{footnote}</p>
      </div>
    </>
  );
}
