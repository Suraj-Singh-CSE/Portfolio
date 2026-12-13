"use client";

import { ShortcutKey } from "@/components/notfound/ShortcutKey";
import { openCommandMenu } from "./events";

// Small "⌘K" badge in the desktop nav that opens the command menu.
export function CommandTrigger() {
  return (
    <button
      type="button"
      onClick={openCommandMenu}
      aria-label="Open command menu"
      aria-haspopup="dialog"
      className="rounded-md border border-border px-2 py-1 text-mono-label normal-case text-muted transition-colors hover:border-accent-line hover:text-text"
    >
      <ShortcutKey />
    </button>
  );
}
