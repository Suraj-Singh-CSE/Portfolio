"use client";

import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { toggleTheme, useTheme } from "@/lib/theme";

const PANEL_ID = "mobile-menu";

// Hash links (/#work) point at sections of the home page, not a page of their own.
function isCurrent(href: string, pathname: string) {
  if (href.includes("#")) return false;
  const strip = (p: string) => p.replace(/\/+$/, "") || "/";
  return strip(href) === strip(pathname);
}

// The ☰ dropdown shown below the md breakpoint.
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const theme = useTheme();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close when the route changes (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const button = buttonRef.current;
    if (!panel || !button) return;

    // Move focus into the panel: the current page's row, else the first row.
    const first =
      panel.querySelector<HTMLElement>('[aria-current="page"]') ??
      panel.querySelector<HTMLElement>("a, button");
    first?.focus();

    // Lock page scroll behind the menu.
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        close(true);
        return;
      }
      if (e.key !== "Tab" || !panel || !button) return;
      // Keep Tab inside the menu button + panel while open.
      const items = [
        button,
        ...panel.querySelectorAll<HTMLElement>("a[href], button"),
      ];
      const index = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey
        ? index <= 0
          ? items.length - 1
          : index - 1
        : index === -1 || index === items.length - 1
          ? 0
          : index + 1;
      e.preventDefault();
      items[next].focus();
    }

    // Widening past md hides the menu, so close it too.
    const wide = window.matchMedia("(min-width: 768px)");
    function onWide(e: MediaQueryListEvent) {
      if (e.matches) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onWide);
      root.style.overflow = prevOverflow;
    };
  }, [open, close]);

  const themeHint =
    theme === "light" ? "switch to dark theme" : "switch to light theme";

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid size-10 place-items-center rounded-[10px] border border-border text-text transition-colors hover:bg-surface"
      >
        {open ? (
          <X size={20} aria-hidden="true" />
        ) : (
          <Menu size={20} aria-hidden="true" />
        )}
      </button>

      {/* Dims the page below the header; tapping it closes the menu. */}
      <div
        aria-hidden="true"
        onClick={() => close(false)}
        className={`absolute inset-x-0 top-full h-[calc(100dvh-100%)] bg-bg/70 transition-opacity duration-150 motion-reduce:transition-none ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        ref={panelRef}
        id={PANEL_ID}
        // inert (not visibility) keeps the closed panel out of the tab order and
        // accessibility tree; it applies at once, so focus can move in on open.
        inert={!open}
        className={`absolute inset-x-4 top-[calc(100%+8px)] rounded-[14px] border border-border bg-surface p-2 shadow-[0_16px_40px_-12px_rgb(0_0_0/0.45)] transition-[opacity,translate] duration-150 ease-out motion-reduce:transition-none ${
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        <ul>
          {navLinks.map((l, i) => {
            const current = isCurrent(l.href, pathname);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => close(false)}
                  aria-current={current ? "page" : undefined}
                  className="group flex h-[52px] items-center gap-3.5 rounded-[10px] px-3 outline-offset-[-2px] transition-colors hover:bg-sunken focus:bg-sunken aria-[current=page]:bg-sunken"
                >
                  <span className="w-4 font-mono text-[11px] leading-none text-muted" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-heading-s flex-1 capitalize text-text">
                    {l.label}
                  </span>
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="text-muted transition-colors group-hover:text-accent group-focus:text-accent group-aria-[current=page]:text-accent"
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex h-12 items-center justify-between border-t border-border">
          <button
            type="button"
            onClick={toggleTheme}
            className="text-mono-m flex h-11 items-center gap-3.5 rounded-lg px-3 text-muted transition-colors hover:text-text"
          >
            <span aria-hidden="true" className="w-4 text-center text-base leading-none">
              ◐
            </span>
            light / dark
            <span className="sr-only">, {themeHint}</span>
          </button>
          <a
            href={`mailto:${site.email}`}
            onClick={() => close(false)}
            className="text-mono-m flex h-11 items-center gap-1.5 rounded-lg px-3 text-accent transition-opacity hover:opacity-80"
          >
            email
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
