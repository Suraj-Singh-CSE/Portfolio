import type { CSSProperties } from "react";
import { caseStudyHref, projects } from "@/lib/projects";
import { GraphController } from "./GraphController";
import { GraphNode } from "./GraphNode";
import { EDGES, edgePaths, graphCss, SINK_L, T, TR_L } from "./layout";
import { MiniPreview, SourceAbout } from "./NodeDetails";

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
 *
 * Interaction: everything is server-rendered; GraphController (the only client
 * code) sets `data-hl` on the root, and the stylesheet from `graphCss()` moves
 * cards and edges for that state. Each edge is an SVG stretched between its two
 * ports, drawing the Figma bezier in a 1×1 viewBox, so it follows moving nodes.
 */

const CSS = graphCss();

function vars(v: Record<string, string>) {
  return v as CSSProperties;
}

function DesktopEdges() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      {EDGES.map((e) => {
        const p = edgePaths(e.side);
        return (
          <div key={e.id} data-edge={e.id} data-from={e.from} data-to={e.to}>
            <svg viewBox="0 0 1 1" preserveAspectRatio="none">
              {(["down", "up"] as const).map((dir) => (
                <g key={dir} data-dir={dir}>
                  <path d={p[dir]} fill="none" stroke="currentColor" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
                  {/* Packets: zero-length dashes with round caps, moving source → sink. */}
                  <path
                    d={p[dir]}
                    className="pkt"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={6}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              ))}
            </svg>
            {(["a", "b"] as const).map((end) => (
              <span
                key={end}
                data-port={end}
                className="absolute size-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-current bg-bg"
              />
            ))}
          </div>
        );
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

// Each node's centre y comes from `--cy` (graph px), set per state by the stylesheet.
const placed = "lg:absolute lg:left-(--x) lg:top-[calc(var(--cy)*var(--t))] lg:w-(--w) lg:-translate-y-1/2";

export function PipelineGraph() {
  return (
    <GraphController className="pg @container mt-6 [--t:clamp(0.82px,calc(100cqw/1328),1px)] [--u:1px] lg:mt-[calc(70*var(--t))] lg:[--u:var(--t)]">
      <style>{CSS}</style>
      <span id="pg-tap-hint" hidden>
        Tap again to open
      </span>
      <div className="relative lg:h-[calc(440*var(--t))]">
        <DesktopEdges />
        <ol className="flex flex-col gap-3 lg:block">
          <li
            data-slot="source"
            className={`mb-3 lg:mb-0 ${placed}`}
            style={vars({ "--x": `calc(var(--sx) * ${T})`, "--w": `calc(var(--sw) * ${T})` })}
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
                  src="/images/suraj-avatar.webp"
                  alt="Suraj Singh"
                  width={44}
                  height={44}
                  className="absolute right-3.5 top-3 size-11 rounded-full border-2 border-border object-cover lg:right-[calc(14*var(--t))] lg:top-[calc(12*var(--t))] lg:size-[calc(44*var(--t))]"
                />
              }
              about={<SourceAbout />}
            />
          </li>
          {projects.map((p) => {
            const active = !!p.featured;
            return (
              <li
                key={p.slug}
                data-slot={p.slug}
                className={`relative pl-8 lg:pl-0 ${placed}`}
                style={vars({ "--x": `calc(${TR_L})`, "--w": `calc(340 * ${T})` })}
              >
                <MobileBranch active={active} />
                <GraphNode
                  id={p.slug}
                  href={caseStudyHref(p.slug)}
                  label={`Transform · ${p.nodeLabel}`}
                  title={p.name}
                  desc={p.nodeDesc}
                  active={active}
                  preview={<MiniPreview slug={p.slug} />}
                />
              </li>
            );
          })}
          <li
            data-slot="sink"
            className={`mt-3 lg:mt-0 ${placed}`}
            style={vars({ "--x": `calc(${SINK_L})`, "--w": `calc(305 * ${T})` })}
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
    </GraphController>
  );
}
