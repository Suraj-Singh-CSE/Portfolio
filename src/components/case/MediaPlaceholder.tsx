import type { ReactNode } from "react";

type MediaPlaceholderProps = {
  /** Text shown on sm+ (left-aligned, vertically centred), e.g. "[ 20–30s screen recording: … ]". */
  label: ReactNode;
  /** Short centred text for phones, e.g. "demo video · coming soon". Defaults to `label`. */
  labelShort?: ReactNode;
  /** Show the 40px browser-style top bar on sm+. Default true. */
  chrome?: boolean;
  /** Accent mono label inside the top bar (e.g. "Stage 02 — AI Mapping"). */
  barLabel?: ReactNode;
  /** sm+ aspect ratio class. Default "sm:aspect-[1328/720]" (the hero media). */
  aspectClass?: string;
  /** Phone height class. Default "h-[220px]". */
  mobileHeightClass?: string;
  /** Set false to hide the whole block on phones. Default true. */
  showOnMobile?: boolean;
  className?: string;
  id?: string;
};

/**
 * "Coming soon" media slot: a sunken frame with a placeholder caption.
 * Swap it for a real <video>/<img> later without touching the layout.
 */
export function MediaPlaceholder({
  label,
  labelShort,
  chrome = true,
  barLabel,
  aspectClass = "sm:aspect-[1328/720]",
  mobileHeightClass = "h-[220px]",
  showOnMobile = true,
  className = "",
  id,
}: MediaPlaceholderProps) {
  return (
    <div
      id={id}
      className={`relative overflow-hidden rounded-xl border border-border bg-sunken sm:h-auto sm:rounded-2xl ${aspectClass} ${mobileHeightClass} ${
        showOnMobile ? "" : "hidden sm:block"
      } ${className}`}
    >
      {chrome ? (
        <div className="hidden h-10 items-center bg-surface px-6 sm:flex">
          {barLabel ? <p className="text-mono-label text-accent">{barLabel}</p> : null}
        </div>
      ) : null}
      <p className="absolute inset-x-5 top-1/2 -translate-y-1/2 text-center font-mono text-[11px] leading-[1.4] text-muted sm:inset-x-14 sm:text-left sm:text-mono-m">
        {labelShort !== undefined ? (
          <>
            <span className="sm:hidden">{labelShort}</span>
            <span className="hidden sm:inline">{label}</span>
          </>
        ) : (
          label
        )}
      </p>
    </div>
  );
}
