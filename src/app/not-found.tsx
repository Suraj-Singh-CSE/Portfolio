import Link from "next/link";

export const metadata = { title: "Page not found" };

// Simple version for Day 1 — the broken-pipeline graphic comes on Day 4.
export default function NotFound() {
  return (
    <section className="bg-dot-grid">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-24 md:px-14 md:py-40">
        <p className="text-mono-label text-accent">Error 404 · broken pipeline</p>
        <h1 className="text-display-l max-w-[14ch] md:text-[4.5rem] md:leading-[1.04] md:tracking-[-0.03em]">
          This node doesn’t exist.
        </h1>
        <p className="max-w-[52ch] text-body-l text-muted">
          The page you’re looking for was moved, renamed, or never existed.
          Let’s get you back on a working path.
        </p>
        <Link
          href="/"
          className="inline-flex h-11 w-fit items-center rounded-full bg-accent px-5 text-mono-m text-on-accent"
        >
          ← Back to home
        </Link>
      </div>
    </section>
  );
}
