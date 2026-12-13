import Link from "next/link";
import { caseStudyHref, type Project } from "@/lib/projects";
import { BrowserMock } from "./BrowserMock";

// Smaller project card. The "Read case study" link stretches over the whole
// card (::after overlay) so the card is one click/tab target without nesting.
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="relative flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent-line focus-within:border-accent-line motion-reduce:transition-none sm:p-7">
      <BrowserMock heightClass="sm:h-[240px]" />
      <p className="text-mono-label text-muted">
        <span className="sm:hidden">{project.eyebrowShort}</span>
        <span className="hidden sm:inline">{project.eyebrow}</span>
      </p>
      <h3 className="text-heading-m">{project.name}</h3>
      <p className="text-body-m text-muted">
        <span className="sm:hidden">{project.summaryShort}</span>
        <span className="hidden sm:inline">{project.summary}</span>
      </p>
      <p className="hidden font-mono text-[11px] leading-[1.4] text-muted sm:block">
        <span className="sr-only">Tech stack: </span>
        {project.stack.join(" · ")}
      </p>
      <p>
        <Link
          href={caseStudyHref(project.slug)}
          className="text-mono-m text-accent after:absolute after:inset-0 after:rounded-2xl"
        >
          Read case study
          <span className="sr-only">: {project.name}</span>
          <span aria-hidden="true">&nbsp;→</span>
        </Link>
      </p>
    </article>
  );
}
