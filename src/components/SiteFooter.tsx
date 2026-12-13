import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 text-mono-m text-muted md:px-14">
        <p>© 2026 {site.name}</p>
        <a href="#main" className="transition-colors hover:text-text">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
