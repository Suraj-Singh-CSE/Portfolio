"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode, type SyntheticEvent } from "react";
import { dimsHero, SLUGS, type Hl } from "./layout";

/*
 * The only client code of the hero. It decides which node is "open" and
 * writes that to a few attributes; all motion is CSS (see layout.ts).
 *
 *   pointer (≥1024, fine pointer): hover / focus opens, click zooms → navigate
 *   touch or <1024:                first tap opens, second tap navigates
 *   keyboard:                      focus opens, Enter = click, Escape closes
 */

const HOVER_MQ = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
const REDUCE_MQ = "(prefers-reduced-motion: reduce)";
const ZOOM_MS = 600;
const isTransform = (id: string | undefined): id is (typeof SLUGS)[number] =>
  !!id && (SLUGS as string[]).includes(id);

type State = { hl: Hl; tap: boolean };

export function GraphController({ className, children }: { className: string; children: ReactNode }) {
  const router = useRouter();
  const root = useRef<HTMLElement>(null);
  const pointer = useRef<string>("mouse");
  const zoomEls = useRef<HTMLElement[]>([]);
  const zooming = useRef(false);
  const [state, setState] = useState<State>({ hl: "rest", tap: false });

  const tapMode = () =>
    pointer.current === "touch" || pointer.current === "pen" || !window.matchMedia(HOVER_MQ).matches;
  const open = (hl: Hl) => setState((s) => (s.hl === hl ? s : { hl, tap: tapMode() }));

  // Mirror the state onto the nodes (server-rendered, so set attributes directly).
  useEffect(() => {
    root.current?.querySelectorAll<HTMLElement>("[data-node]").forEach((n) => {
      const isOpen = n.dataset.node === state.hl;
      n.toggleAttribute("data-open", isOpen);
      if (isOpen && state.tap && isTransform(state.hl)) n.setAttribute("aria-describedby", "pg-tap-hint");
      else n.removeAttribute("aria-describedby");
    });
  }, [state]);

  // Remove the zoom layer on unmount, and when the page comes back from the bfcache.
  useEffect(() => {
    const clear = () => {
      zoomEls.current.forEach((el) => el.remove());
      zoomEls.current = [];
      zooming.current = false;
    };
    const onShow = (e: PageTransitionEvent) => e.persisted && (clear(), setState({ hl: "rest", tap: false }));
    window.addEventListener("pageshow", onShow);
    return () => {
      window.removeEventListener("pageshow", onShow);
      clear();
    };
  }, []);

  const nodeOf = (e: SyntheticEvent) => (e.target as Element).closest<HTMLAnchorElement>("a[data-node]");

  function zoom(card: HTMLAnchorElement, href: string) {
    router.prefetch(href);
    const r = card.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const t = r.width / 340; // the card is 340·t wide
    // Target ≈ 816×520 at 1440 (×2.4), kept inside the viewport.
    const s = Math.min(2.4, (vw * 0.86) / r.width, (vh * 0.8) / r.height);

    const backdrop = document.createElement("div");
    backdrop.className = "bg-dot-grid";
    backdrop.style.cssText = "position:fixed;inset:0;z-index:100;background-color:var(--bg)";

    // Lay the clone out at its final size (crisp text), then FLIP it from the card's box.
    const clone = card.cloneNode(true) as HTMLElement;
    clone.removeAttribute("href");
    clone.removeAttribute("aria-describedby");
    clone.setAttribute("aria-hidden", "true");
    // Always show the open card (border, glow, "open ↵", mini preview) at its final look, even when
    // the click came before the hover/focus had opened it: set the state and skip its transitions.
    clone.setAttribute("data-open", "");
    for (const el of [clone, ...clone.querySelectorAll<HTMLElement>("*")]) {
      el.style.transition = "none";
      el.style.transitionDelay = "0s";
    }
    clone.style.cssText = `position:fixed;z-index:101;margin:0;pointer-events:none;transform-origin:0 0;--t:${t * s}px;--u:${t * s}px;width:${r.width * s}px;left:0;top:0`;
    document.body.append(backdrop, clone);
    zoomEls.current.push(backdrop, clone);

    const f = clone.getBoundingClientRect();
    const left = (vw - f.width) / 2;
    const top = (vh - f.height) / 2;
    clone.style.left = `${left}px`;
    clone.style.top = `${top}px`;
    const k = r.width / f.width;
    const opts = { duration: ZOOM_MS, easing: "cubic-bezier(0.65, 0, 0.25, 1)", fill: "both" as const };
    clone.animate(
      [{ transform: `translate(${r.left - left}px, ${r.top - top}px) scale(${k})` }, { transform: "none" }],
      opts,
    );
    backdrop.animate([{ opacity: 0 }, { opacity: 1 }], { ...opts, easing: "ease-out" });
    window.setTimeout(() => router.push(href), ZOOM_MS);
  }

  return (
    <nav
      ref={root}
      aria-label="Projects pipeline"
      className={className}
      data-hl={state.hl}
      data-tap={state.tap || undefined}
      data-dimhero={dimsHero(state.hl) || undefined}
      onPointerDown={(e) => {
        pointer.current = e.pointerType;
      }}
      onPointerOver={(e) => {
        pointer.current = e.pointerType;
        const n = nodeOf(e);
        if (e.pointerType === "mouse" && n && !tapMode()) open(n.dataset.node as Hl);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse" && !tapMode()) open("rest");
      }}
      onFocus={(e) => {
        const n = nodeOf(e);
        // Only keyboard focus opens a node: a tap also focuses the link, and must not count as the first tap.
        if (n && n.matches(":focus-visible")) open(n.dataset.node as Hl);
      }}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node | null) && !tapMode()) open("rest");
      }}
      onKeyDown={(e) => {
        pointer.current = "keyboard";
        if (e.key === "Escape") open("rest");
      }}
      onClickCapture={(e) => {
        const n = nodeOf(e);
        const id = n?.dataset.node;
        // Modified / middle clicks keep the browser's default (new tab etc.); source and sink are plain links.
        if (!n || !isTransform(id) || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (tapMode()) {
          if (state.hl !== id) {
            e.preventDefault(); // first tap: open the preview; the second one follows the link
            open(id);
          }
          return;
        }
        if (window.matchMedia(REDUCE_MQ).matches) return; // plain navigation, no zoom
        e.preventDefault(); // next/link sees defaultPrevented and leaves the navigation to us
        if (zooming.current) return;
        zooming.current = true;
        open(id);
        zoom(n, n.getAttribute("href")!);
      }}
    >
      {children}
    </nav>
  );
}
