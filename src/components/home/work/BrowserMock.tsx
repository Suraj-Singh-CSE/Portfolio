type BrowserMockProps = {
  /** Desktop/tablet height of the mock, e.g. "sm:h-[400px]" */
  heightClass: string;
};

// "Screenshots coming soon" placeholder: a browser window with skeleton lines.
// On phones the skeleton is swapped for a short centred text label.
export function BrowserMock({ heightClass }: BrowserMockProps) {
  return (
    <div
      className={`relative flex h-32 items-center justify-center overflow-hidden rounded-xl border border-border bg-sunken sm:block ${heightClass}`}
    >
      <p className="font-mono text-[11px] leading-[1.4] text-muted sm:sr-only">
        screenshots · coming soon
      </p>
      <div aria-hidden="true" className="hidden sm:block">
        <div className="h-7 bg-surface" />
        <div className="px-6 pt-7">
          <div className="h-2.5 w-[35%] rounded bg-accent" />
          <div className="mt-[18px] h-2 w-[60%] rounded bg-grid-dot" />
          <div className="mt-2.5 h-2 w-[50%] rounded bg-grid-dot" />
          <div className="mt-[26px] flex gap-3">
            <div className="h-2 w-[25%] rounded bg-grid-dot" />
            <div className="h-2 w-[25%] rounded bg-grid-dot" />
          </div>
          <div className="mt-4 h-2 w-[45%] rounded bg-grid-dot" />
        </div>
      </div>
    </div>
  );
}
