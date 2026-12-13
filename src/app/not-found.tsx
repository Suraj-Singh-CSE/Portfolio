import type { Metadata } from "next";
import Link from "next/link";
import { BrokenPipeline, RequestedPath, ShortcutKey } from "@/components/notfound";
import { pillPrimary, pillSecondary } from "@/components/ui/pill";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const hint = "font-mono text-[11px] leading-[1.4] text-muted";

// The 404 page ("broken pipeline"). Static export writes it to /404.html.
// Phones/tablets: drawing above the text. From lg: text left, drawing right
// (vertical until xl, horizontal from xl, as in the desktop design).
export default function NotFound() {
  return (
    <section className="bg-dot-grid">
      <div className="mx-auto flex max-w-[1440px] px-5 pb-10 pt-9 md:px-14 md:py-16 lg:min-h-[calc(100dvh-146px)] lg:items-center lg:py-12 lg:pb-[calc(3rem+28px)]">
        <div className="grid w-full grid-cols-1 gap-7 md:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)] lg:gap-x-16 xl:grid-cols-[minmax(0,620px)_minmax(0,624px)] xl:justify-between xl:gap-x-10">
          <BrokenPipeline className="md:max-w-[480px] lg:col-start-2 lg:row-start-1 lg:w-full lg:max-w-none lg:self-center xl:mt-20 xl:self-start" />

          <div className="flex flex-col gap-4 md:gap-6 lg:col-start-1 lg:row-start-1">
            <p className="text-mono-label text-accent">Error 404 · broken pipeline</p>
            <h1 className="text-[2.75rem] font-medium leading-[1.08] tracking-[-0.02em] md:text-[3.75rem] md:leading-[1.04] md:tracking-[-0.03em] lg:text-[4.5rem]">
              This node doesn’t exist.
            </h1>
            <p className="sr-only">
              Requested address: <RequestedPath />
            </p>
            <p className="max-w-[520px] text-body-m text-muted md:text-body-l">
              The page you’re looking for was moved, renamed, or never existed. Let’s get you back
              on a working path.
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3">
              <Link href="/" className={pillPrimary}>
                ← Back to home
              </Link>
              <Link href="/#work" className={pillSecondary}>
                See my work
              </Link>
            </div>
            <p className={`${hint} md:hidden`}>or open the menu ☰ to find your way</p>
            <p className={`${hint} hidden md:block`}>
              or press <ShortcutKey /> to search the site
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
