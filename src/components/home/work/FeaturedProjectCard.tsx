import Link from "next/link";
import { Chip } from "@/components/ui/Chip";
import { caseStudyHref, type Project } from "@/lib/projects";
import { BrowserMock } from "./BrowserMock";

// Large featured card (DataBridge AI).
// The whole card is clickable: the case-study link stretches over the card
// with an ::after overlay; "Live demo" sits above it (relative z-10).
export function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <article className="relative flex flex-col gap-4 rounded-2xl border border-accent bg-surface p-5 sm:gap-10 sm:p-10 lg:grid lg:grid-cols-[460px_minmax(0,1fr)] lg:items-start lg:gap-12">
      <div className="flex min-w-0 flex-col">
        <p className="text-mono-label text-muted sm:text-accent">
          <span className="sm:hidden">{project.eyebrowShort}</span>
          <span className="hidden sm:inline">{project.eyebrow}</span>
        </p>
        <h3 className="mt-4 text-heading-m sm:text-display-l">{project.name}</h3>
        <p className="mt-4 text-body-m text-muted sm:mt-5 sm:text-body-l">
          <span className="sm:hidden">{project.summaryShort}</span>
          <span className="hidden sm:inline">{project.summary}</span>
        </p>
        <ul aria-label="Tech stack" className="mt-6 hidden flex-wrap gap-2 sm:flex">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Chip>{tech}</Chip>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-6 sm:mt-6 sm:gap-3">
          <Link
            href={caseStudyHref(project.slug)}
            className="text-mono-m text-accent after:absolute after:inset-0 after:rounded-2xl sm:inline-flex sm:h-11 sm:items-center sm:rounded-full sm:bg-accent sm:px-5 sm:text-on-accent sm:focus-visible:rounded-full!"
          >
            Read case study
            <span className="sr-only">: {project.name}</span>
            <span aria-hidden="true">&nbsp;→</span>
          </Link>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 text-mono-m text-text transition-colors hover:text-accent motion-reduce:transition-none sm:inline-flex sm:h-11 sm:items-center sm:rounded-full sm:border sm:border-border sm:px-5 sm:hover:border-accent-line sm:hover:text-text sm:focus-visible:rounded-full!"
            >
              Live demo
              <span aria-hidden="true">&nbsp;↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>
      <div className="order-first min-w-0 sm:order-none">
        <BrowserMock heightClass="sm:h-[400px]" />
        <p className="mt-4 hidden font-mono text-[11px] leading-[1.4] text-muted sm:block">
          8-stage pipeline · human-in-the-loop AI
        </p>
      </div>
    </article>
  );
}
