// Light/dark theme, shared by the nav switch and the command menu.
// The inline script in layout.tsx applies the saved choice before paint;
// these helpers read and change it afterwards.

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
