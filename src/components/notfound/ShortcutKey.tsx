"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

function readKey(): string {
  const platform =
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ??
    navigator.platform ??
    "";
  return /mac|iphone|ipad|ipod/i.test(platform) ? "⌘K" : "Ctrl K";
}

/** "⌘K" on Apple devices, "Ctrl K" elsewhere ("⌘K" in the static HTML). */
export function ShortcutKey() {
  return <>{useSyncExternalStore(subscribe, readKey, () => "⌘K")}</>;
}
