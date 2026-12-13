import { useSyncExternalStore } from "react";

// Light/dark theme, shared by every switch on the site (nav, mobile menu,
// command menu). The inline script in layout.tsx applies the saved choice
// before paint; these helpers read and change it afterwards.

export type Theme = "dark" | "light";

const EVENT = "themechange";

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function setTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked (private mode); the switch still works for this visit.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function toggleTheme() {
  setTheme(getTheme() === "light" ? "dark" : "light");
}

/** Subscribe to theme changes (for useSyncExternalStore). */
export function subscribeTheme(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

/** Current theme, or null during the server render and first hydration pass. */
export function useTheme(): Theme | null {
  return useSyncExternalStore(subscribeTheme, getTheme, () => null);
}
