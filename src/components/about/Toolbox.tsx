import { toolbox, toolboxNote } from "./content";

// "03 — Toolbox": four labelled lists. Phones: 2 × 2, one tool per line.
// sm+: each group under a top rule; four columns from lg.
export function Toolbox() {
  return (
    <>
      <div className="grid grid-cols-2 gap-y-5 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
        {toolbox.map((group) => (
          <div key={group.label} className="flex min-w-0 flex-col gap-1.5 pr-2 sm:gap-3 sm:border-t sm:border-border sm:pt-5 sm:pr-0">
            <h3 className="text-mono-label text-muted">{group.label}</h3>
            <ul className="flex flex-col text-body-m sm:gap-3 sm:text-body-l">
              {group.items.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-10 hidden font-mono text-[11px] leading-[1.4] text-muted sm:block">{toolboxNote}</p>
    </>
  );
}
