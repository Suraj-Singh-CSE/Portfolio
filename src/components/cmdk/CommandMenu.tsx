"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { startTransition, useEffect, useState } from "react";
import { OPEN_EVENT } from "./events";
import { goTo, isTyping, navigate } from "./routes";

// The dialog's code is only downloaded the first time the menu opens;
// this always-loaded part just listens for the shortcuts.
const CommandDialog = dynamic(() => import("./CommandDialog"));

export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let gPressedAt = 0;

    const show = () => startTransition(() => setOpen(true));

    function onKey(e: KeyboardEvent) {
      if (e.defaultPrevented || e.isComposing) return;
      const key = e.key.toLowerCase();

      // ⌘K / Ctrl K toggles the menu from anywhere.
      if (key === "k" && (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey) {
        e.preventDefault();
        startTransition(() => setOpen((o) => !o));
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return;
      if (document.querySelector("[data-cmdk-dialog]")) return;

      if (key === "/") {
        e.preventDefault();
        show();
        return;
      }

      // "g" then a letter jumps to a page.
      if (gPressedAt && e.timeStamp - gPressedAt < 1200) {
        gPressedAt = 0;
        const hit = goTo.find((g) => g.key === key);
        if (hit) {
          e.preventDefault();
          navigate(router, hit.href);
          return;
        }
      }
      gPressedAt = key === "g" && !e.shiftKey ? e.timeStamp : 0;
    }

    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, show);
    };
  }, [router]);

  return open ? <CommandDialog onClose={() => setOpen(false)} /> : null;
}
