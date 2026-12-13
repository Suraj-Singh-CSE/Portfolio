import Link from "next/link";
import { navLinks } from "@/lib/site";
import { CommandTrigger } from "./cmdk/CommandTrigger";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

// Top bar: name on the left, links + theme switch on the right (md and up),
// plus a ⌘K badge for the command menu; the ☰ dropdown menu on small screens.
export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between px-5 md:h-[72px] md:px-14"
      >
        <Link href="/" className="text-mono-m text-text">
          suraj-singh<span className="hidden text-muted md:inline"> / portfolio</span>
        </Link>
        <div className="flex items-center gap-2 md:gap-6">
          <ul className="hidden items-center gap-7 md:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-mono-m text-muted transition-colors hover:text-text"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-4 md:flex">
            <CommandTrigger />
            <ThemeToggle />
          </div>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
