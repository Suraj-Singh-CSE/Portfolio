import { useSyncExternalStore } from "react";

// Light/dark theme shared by every switch on the site.
// The inline script in the root layout sets <html data-theme> before paint;
// these helpers read and change it, and keep all switches in step.

export type Theme = "dark" | "light";

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

/** Current theme, or null during the server render and first hydration pass. */
export function useTheme(): Theme | null {
  return useSyncExternalStore(subscribe, readTheme, () => null);
}

export function toggleTheme() {
  const next: Theme = readTheme() === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked (private mode); the switch still works for this visit.
  }
}
