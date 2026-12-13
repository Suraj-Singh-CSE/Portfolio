import { site } from "@/lib/site";
import { PipelineGraph } from "./hero/PipelineGraph";

// OWNER: helper 1A — hero headline + pipeline graph.
// While a graph node is open (desktop), the headline and intro dim to 35%.
export function Hero() {
  return (
    <section aria-label="Introduction" className="group/hero bg-dot-grid">
      <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 lg:px-14 lg:pb-6 lg:pt-16">
        <div className="lg:flex lg:items-start lg:justify-between lg:gap-12">
          <h1 className="text-display-l transition-opacity duration-250 ease-out lg:group-has-data-dimhero/hero:opacity-35 lg:max-w-[860px] lg:text-display-xl">
            I build software that makes complex work easier.
          </h1>
          <div className="mt-6 transition-opacity duration-250 ease-out lg:group-has-data-dimhero/hero:opacity-35 lg:mt-3 lg:w-[370px] lg:shrink-0">
            <p className="text-body-m text-muted lg:text-body-l">
              I’m Suraj, a software developer in Bangalore. I build practical web, data, and AI
              solutions around what each problem needs.
            </p>
            <p className="mt-6 lg:mt-[43px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent-line bg-accent-soft px-3 py-[7px] text-mono-m text-accent">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                status: open to work
                <span className="sr-only"> — {site.status}</span>
              </span>
            </p>
          </div>
        </div>

        <PipelineGraph />

        <p className="mt-10 hidden font-mono text-[11px] leading-[1.4] text-muted lg:block">
          5 nodes · 6 edges · scroll ↓
        </p>
      </div>
    </section>
  );
}
