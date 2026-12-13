// Other components open the menu by dispatching this window event,
// so they never import the menu itself.
export const OPEN_EVENT = "cmdk:open";

export function openCommandMenu() {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT));
}
