"use client";

import { useSyncExternalStore } from "react";

/** Shown in the static HTML and whenever the real path can't be read. */
const FALLBACK = "this page";

// The path never changes while this page is open, so there is nothing to subscribe to.
const subscribe = () => () => {};

function readPath(): string {
  const raw = window.location.pathname;
  // Opening /404.html (or /404/) directly says nothing useful about where the visitor was going.
  if (/^\/404(\.html|\/)?$/.test(raw)) return FALLBACK;
  try {
    return decodeURI(raw);
  } catch {
    return raw;
  }
}

/**
 * The path the visitor asked for, e.g. "/this-page".
 * The static export can't know it at build time, so the server HTML holds a fallback
 * and the browser swaps in `location.pathname` after hydration. Rendered as text only.
 */
export function RequestedPath() {
  return <>{useSyncExternalStore(subscribe, readPath, () => FALLBACK)}</>;
}
