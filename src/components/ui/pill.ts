// Pill-button looks shared by calls to action (same as the Selected work card).
// Plain class strings so they work on <a>, <Link> and <button> alike.
const pillBase =
  "inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-mono-m transition motion-reduce:transition-none";

/** Green, filled pill (primary action). */
export const pillPrimary = `${pillBase} bg-accent text-on-accent`;

/** Outlined pill (secondary action). */
export const pillSecondary = `${pillBase} border border-border text-text hover:border-accent-line`;
