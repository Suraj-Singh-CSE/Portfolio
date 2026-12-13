import type { useRouter } from "next/navigation";

type Router = ReturnType<typeof useRouter>;

/** Pages reachable with "g" then a letter. */
export const goTo = [
  { key: "w", label: "Work", href: "/#work" },
  { key: "a", label: "About", href: "/about/" },
  { key: "c", label: "Contact", href: "/#contact" },
] as const;

/** Client-side navigation; hash links scroll to their section. */
export function navigate(router: Router, href: string) {
  const [path, id] = href.split("#");
  const samePage = id && (path === "" || path === window.location.pathname);
  const target = samePage ? document.getElementById(id) : null;
  if (target) {
    // Already on the page: just scroll, and keep the URL in step.
    window.history.pushState(null, "", `#${id}`);
    target.scrollIntoView();
    return;
  }
  router.push(href);
}

/** True when the user is typing somewhere, so single-key shortcuts must not fire. */
export function isTyping(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  );
}
