"use client";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Contrast,
  Copy,
  Diamond,
  Search,
  type LucideIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { caseStudyHref, projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { toggleTheme } from "@/lib/theme";
import { goTo, navigate } from "./routes";

const SOURCE_URL = "https://github.com/Suraj-Singh-CSE/Portfolio";

type Item = {
  id: string;
  label: string;
  keywords: string;
  icon: LucideIcon;
  /** Small filled icon (the project diamond) */
  filled?: boolean;
  hint?: string;
  disabled?: boolean;
  /** Return true to keep the menu open (it closes itself later). */
  run?: () => boolean | void;
};

type Group = { heading: string; items: Item[] };

type Props = { onClose: () => void };

export default function CommandDialog({ onClose }: Props) {
  const router = useRouter();
  const uid = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");

  const groups = useMemo<Group[]>(
    () => [
      {
        heading: "Navigate",
        items: goTo.map((g) => ({
          id: `nav-${g.key}`,
          label: g.label,
          keywords: `go page ${g.href}`,
          icon: ArrowRight,
          hint: `g ${g.key}`,
          run: () => navigate(router, g.href),
        })),
      },
      {
        heading: "Projects",
        items: projects.map((p) => ({
          id: `project-${p.slug}`,
          label: p.name,
          keywords: `project case study ${p.nodeLabel} ${p.stack.join(" ")}`,
          icon: Diamond,
          filled: true,
          hint: p.featured ? "featured" : undefined,
          run: () => navigate(router, caseStudyHref(p.slug)),
        })),
      },
      {
        heading: "Actions",
        items: [
          {
            id: "copy-email",
            label: "Copy email",
            keywords: `mail contact ${site.email}`,
            icon: Copy,
            hint: copied ? "Copied" : undefined,
            run: () => {
              copyText(site.email).then(
                () => {
                  setCopied(true);
                  setStatus("Email copied to clipboard");
                  window.setTimeout(onClose, 900);
                },
                () => setStatus("Couldn't copy — the email is " + site.email),
              );
              return true;
            },
          },
          {
            id: "resume",
            label: "Download resume",
            keywords: "cv pdf",
            icon: ArrowDown,
            hint: "soon",
            disabled: true,
          },
          {
            id: "theme",
            label: "Toggle light / dark",
            keywords: "theme mode color appearance",
            icon: Contrast,
            run: toggleTheme,
          },
          {
            id: "source",
            label: "View source on GitHub",
            keywords: "code repo repository github",
            icon: ArrowUpRight,
            run: () => {
              window.open(SOURCE_URL, "_blank", "noopener,noreferrer");
            },
          },
        ],
      },
    ],
    [router, copied, onClose],
  );

  // Filter: every typed word must appear in the label or keywords.
  const visible = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter((it) => {
          const hay = `${it.label} ${it.keywords}`.toLowerCase();
          return words.every((w) => hay.includes(w));
        }),
      }))
      .filter((g) => g.items.length > 0);
  }, [groups, query]);

  const enabled = visible.flatMap((g) => g.items).filter((it) => !it.disabled);
  // The active row falls back to the first match when the old one is filtered out.
  const active = enabled.find((it) => it.id === activeId) ?? enabled[0] ?? null;
  const optionId = (id: string) => `${uid}-${id}`;
  const listId = `${uid}-list`;

  // Focus the input, lock page scroll, and restore both on close.
  useLayoutEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const gap = window.innerWidth - html.clientWidth;
    const prevOverflow = html.style.overflow;
    const prevPadding = html.style.paddingRight;
    html.style.overflow = "hidden";
    if (gap > 0) html.style.paddingRight = `${gap}px`;
    inputRef.current?.focus();
    return () => {
      html.style.overflow = prevOverflow;
      html.style.paddingRight = prevPadding;
      previous?.focus?.({ preventScroll: true });
    };
  }, []);

  // Keep the active row in view while moving with the keyboard.
  useEffect(() => {
    if (!active) return;
    document
      .getElementById(optionId(active.id))
      ?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- optionId only depends on uid
  }, [active?.id]);

  function run(item: Item) {
    if (item.disabled || !item.run) return;
    const keepOpen = item.run();
    if (!keepOpen) onClose();
  }

  function move(step: 1 | -1) {
    if (enabled.length === 0) return;
    const i = active ? enabled.indexOf(active) : -1;
    const next = enabled[(i + step + enabled.length) % enabled.length];
    setActiveId(next.id);
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        move(1);
        break;
      case "ArrowUp":
        e.preventDefault();
        move(-1);
        break;
      case "Home":
      case "End":
        if (e.target !== inputRef.current || query === "") {
          e.preventDefault();
          const edge = e.key === "Home" ? enabled[0] : enabled.at(-1);
          if (edge) setActiveId(edge.id);
        }
        break;
      case "Enter":
        if (e.nativeEvent.isComposing) return;
        e.preventDefault();
        if (active) run(active);
        break;
      case "Escape":
        e.preventDefault();
        e.stopPropagation();
        onClose();
        break;
      case "Tab": {
        // Trap focus between the input and the close button.
        const focusables = Array.from(
          e.currentTarget.querySelectorAll<HTMLElement>("input, button"),
        );
        const first = focusables[0];
        const last = focusables.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
        break;
      }
    }
  }

  const hasResults = visible.length > 0;

  return (
    <div
      data-cmdk-dialog=""
      className="fixed inset-0 z-50 flex justify-center px-4 pt-4 sm:pt-[110px]"
      onKeyDown={onKeyDown}
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-bg/85 transition-opacity duration-150 starting:opacity-0"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        className="relative flex h-fit max-h-[calc(100dvh-2rem)] w-full max-w-[620px] flex-col overflow-hidden rounded-[14px] border border-border bg-surface shadow-[0_32px_80px_-16px_rgb(0_0_0/0.6)] transition-[opacity,translate] duration-150 ease-out in-data-[theme=light]:shadow-[0_24px_64px_-16px_rgb(12_14_18/0.22)] starting:-translate-y-1 starting:opacity-0 sm:max-h-[calc(100dvh-140px)]"
      >
        {/* Search */}
        <div className="flex h-[62px] shrink-0 items-center gap-3 border-b border-border pl-5 pr-4">
          <Search size={14} aria-hidden="true" className="shrink-0 text-muted" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label="Search commands"
            aria-expanded={hasResults}
            aria-controls={hasResults ? listId : undefined}
            aria-autocomplete="list"
            aria-activedescendant={active ? optionId(active.id) : undefined}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            placeholder="Type a command or search…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveId(null);
            }}
            className="min-w-0 flex-1 bg-transparent text-body-l text-text outline-none placeholder:text-muted focus-visible:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-[5px] border border-border px-1.5 py-0.5 font-mono text-[11px] leading-4 text-muted transition-colors hover:text-text"
          >
            esc<span className="sr-only"> — close menu</span>
          </button>
        </div>

        {/* Results */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-1">
          {hasResults ? (
            <div
              id={listId}
              role="listbox"
              aria-label="Commands"
            >
              {visible.map((g) => {
                const headingId = `${uid}-${g.heading}`;
                return (
                  <div key={g.heading} role="group" aria-labelledby={headingId}>
                    <div
                      id={headingId}
                      className="px-5 pb-2 pt-4 text-mono-label text-[10px] text-muted"
                    >
                      {g.heading}
                    </div>
                    {g.items.map((it) => {
                      const isActive = active?.id === it.id;
                      const Icon = it.icon;
                      return (
                        <div
                          key={it.id}
                          id={optionId(it.id)}
                          role="option"
                          aria-selected={isActive}
                          aria-disabled={it.disabled || undefined}
                          onMouseMove={() => {
                            if (!it.disabled && !isActive) setActiveId(it.id);
                          }}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => run(it)}
                          className={`flex h-[43px] items-center gap-2 px-5 text-body-m ${
                            it.disabled
                              ? "cursor-not-allowed text-muted"
                              : "cursor-pointer"
                          } ${isActive ? "bg-accent-soft text-accent" : it.disabled ? "" : "text-text"}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`grid w-3 shrink-0 place-items-center ${isActive ? "" : "text-muted"}`}
                          >
                            <Icon
                              size={it.filled ? 8 : 12}
                              fill={it.filled ? "currentColor" : "none"}
                            />
                          </span>
                          <span className="min-w-0 flex-1 truncate">
                            {it.label}
                          </span>
                          {it.hint && (
                            <span
                              className={`shrink-0 font-mono text-[11px] ${
                                it.id === "copy-email" && copied
                                  ? "text-accent"
                                  : "text-muted"
                              }`}
                            >
                              {it.hint}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="px-5 py-10 text-center text-body-m text-muted">
              No results for “{query.trim()}”
            </p>
          )}
        </div>

        {/* Footer */}
        <div
          aria-hidden="true"
          className="flex h-10 shrink-0 items-center gap-5 border-t border-border bg-sunken px-5 font-mono text-[11px] text-muted"
        >
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span className="hidden sm:inline">esc close</span>
        </div>

        <p role="status" aria-live="polite" className="sr-only">
          {status ||
            (query && !hasResults ? "No results" : "")}
        </p>
      </div>
    </div>
  );
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Older or locked-down browsers: fall back to a hidden textarea.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    if (!ok) throw new Error("copy failed");
  }
}
