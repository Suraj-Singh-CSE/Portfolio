"use client";

import { useEffect, useRef, useState } from "react";
import { Copy } from "lucide-react";
import { pillPrimary } from "@/components/ui/pill";

const LABEL_MS = 1500;
const TOAST_MS = 6000;

// Old-browser fallback: copy through a temporary, off-screen input.
function legacyCopy(text: string): boolean {
  const input = document.createElement("input");
  input.value = text;
  input.readOnly = true;
  input.setAttribute("aria-hidden", "true");
  input.style.position = "fixed";
  input.style.opacity = "0";
  input.style.pointerEvents = "none";
  document.body.appendChild(input);
  input.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  input.remove();
  return ok;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Permission denied / insecure context: try the legacy path.
  }
  return legacyCopy(text);
}

// Desktop "copy email" pill. A real <button>, so click, Enter and Space all work.
// The tooltip shows on hover and keyboard focus (Esc hides it); after copying,
// the label swaps for 1.5s, a toast with a mailto link appears, and an
// aria-live region announces "Email copied".
export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(false);
  const [message, setMessage] = useState("");
  const [tipHidden, setTipHidden] = useState(false);
  const labelTimer = useRef<number | undefined>(undefined);
  const toastTimer = useRef<number | undefined>(undefined);
  const toastHeld = useRef(false);
  const mailto = `mailto:${email}`;

  useEffect(
    () => () => {
      window.clearTimeout(labelTimer.current);
      window.clearTimeout(toastTimer.current);
    },
    [],
  );

  function scheduleToastHide() {
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      if (!toastHeld.current) setToast(false);
    }, TOAST_MS);
  }

  async function handleCopy() {
    const ok = await copyText(email);
    if (!ok) {
      // Nothing could be copied: open the mail app instead.
      window.location.href = mailto;
      return;
    }
    setCopied(true);
    setToast(true);
    // Clear first so repeating the same text is announced again.
    setMessage("");
    window.requestAnimationFrame(() => setMessage("Email copied"));
    window.clearTimeout(labelTimer.current);
    labelTimer.current = window.setTimeout(() => setCopied(false), LABEL_MS);
    scheduleToastHide();
  }

  // Keep the toast while the pointer or focus is inside it (no timing trap).
  function holdToast(held: boolean) {
    toastHeld.current = held;
    if (!held) scheduleToastHide();
  }

  return (
    <div
      className="relative"
      onMouseLeave={() => setTipHidden(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") setTipHidden(true);
      }}
    >
      <button
        type="button"
        onClick={handleCopy}
        onBlur={() => setTipHidden(false)}
        className={`peer ${pillPrimary} hover:-translate-y-0.5 hover:shadow-[0_6px_24px_-6px_color-mix(in_oklab,var(--accent)_55%,transparent)] motion-reduce:hover:translate-y-0`}
      >
        {copied ? (
          <>
            <span aria-hidden="true">✓</span> copied to clipboard
          </>
        ) : (
          <>
            {email}
            <span className="sr-only">, copy email address</span>
            <Copy aria-hidden="true" size={14} strokeWidth={2} />
          </>
        )}
      </button>

      {/* Visual hint only; screen readers get the button name + the toast link. */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-full left-0 mb-2.5 whitespace-nowrap rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] leading-[1.4] text-text opacity-0 transition-opacity motion-reduce:transition-none ${
          tipHidden || copied ? "" : "peer-hover:opacity-100 peer-focus-visible:opacity-100"
        }`}
      >
        click to copy · ↗ to open mail
      </span>

      <div role="status" aria-live="polite" className="sr-only">
        {message}
      </div>

      {toast ? (
        <div
          onMouseEnter={() => holdToast(true)}
          onMouseLeave={() => holdToast(false)}
          onFocus={() => holdToast(true)}
          onBlur={() => holdToast(false)}
          className="absolute left-0 top-full z-10 mt-3 flex items-center gap-3 whitespace-nowrap rounded-xl border border-accent-line bg-surface py-3.5 pl-4 pr-4 text-body-m text-text shadow-lg shadow-bg/60 transition-[opacity,translate] duration-300 ease-out starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none"
        >
          <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          Email copied. Talk soon!
          <a
            href={mailto}
            className="rounded-sm font-mono text-[11px] leading-[1.4] text-accent underline-offset-4 hover:underline"
          >
            open mail app<span aria-hidden="true">&nbsp;↗</span>
          </a>
        </div>
      ) : null}
    </div>
  );
}
