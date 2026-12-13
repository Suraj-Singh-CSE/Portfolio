import { journey } from "./content";

// "02 — Journey": ordered timeline, oldest first; the last step is "now" (accent dot).
// Phones: year · dot · one-line text, no rail. sm+: year column, a vertical rail
// with dots, then title + small muted detail line (96px per step).
export function Journey() {
  const lastIndex = journey.length - 1;
  return (
    <ol className="flex flex-col gap-5 sm:gap-0">
      {journey.map((step, i) => {
        const first = i === 0;
        const last = i === lastIndex;
        return (
          <li
            key={step.when}
            aria-current={last ? "step" : undefined}
            className="grid grid-cols-[70px_10px_minmax(0,1fr)] gap-x-4 sm:min-h-24 sm:grid-cols-[120px_14px_minmax(0,1fr)] sm:gap-x-8"
          >
            <p
              className={`pt-1 font-mono text-[11px] leading-[1.4] sm:pt-0 sm:text-mono-m ${last ? "text-accent" : "text-muted"}`}
            >
              {step.when}
            </p>

            <div aria-hidden="true" className="relative">
              {/* Rail segment (sm+): from the first dot down, ending at the last dot. */}
              <span
                className={`absolute left-1/2 hidden w-0.5 -translate-x-1/2 sm:block ${
                  first ? "top-3.5 bottom-0" : last ? "top-0 h-3.5" : "inset-y-0"
                } ${last ? "bg-accent" : "bg-border"}`}
              />
              <span
                className={`relative mt-1.5 block size-2.5 rounded-full border-[1.5px] sm:mt-2 sm:size-3.5 ${
                  last ? "border-accent bg-accent" : "border-muted bg-bg"
                }`}
              />
            </div>

            <div className="flex flex-col gap-1.5 sm:pb-6">
              <p className="text-body-m sm:text-heading-s">
                {step.short ? (
                  <>
                    <span className="sm:hidden">{step.short}</span>
                    <span className="hidden sm:inline">{step.title}</span>
                  </>
                ) : (
                  step.title
                )}
              </p>
              <p className="hidden font-mono text-[11px] leading-[1.4] text-muted sm:block">{step.sub}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
