import Link from "next/link";
import type { ReactNode } from "react";
import { pillPrimary, pillSecondary } from "@/components/ui/pill";
import { MetaGrid, type MetaItem } from "./MetaGrid";
import { caseContainer, Swap } from "./shared";

export type CaseAction = {
  label: string;
  href: string;
  /** Opens in a new tab, adds "↗" and a screen-reader "(opens in a new tab)". */
  external?: boolean;
  /** Filled green pill. Others are outlined. */
  primary?: boolean;
};

type CaseHeroProps = {
  /** Accent mono line above the title, e.g. "Case study · 2026 · Design + Full-stack + AI". */
  eyebrow: string;
  eyebrowShort?: string;
  /** Project name — rendered as the page's only <h1>. */
  title: string;
  intro: string;
  introShort?: string;
  meta: MetaItem[];
  actions: CaseAction[];
  /** Big media slot under the actions (usually a <MediaPlaceholder />). */
  media?: ReactNode;
};

export function CaseHero({ eyebrow, eyebrowShort, title, intro, introShort, meta, actions, media }: CaseHeroProps) {
  return (
    <section aria-labelledby="case-title" className={`${caseContainer} pb-12 pt-8 sm:pb-24 sm:pt-10 lg:pb-28`}>
      <div className="flex flex-col gap-5 sm:gap-10">
        <div className="flex max-w-[760px] flex-col gap-5">
          <p className="text-mono-label text-accent">
            <Swap long={eyebrow} short={eyebrowShort} />
          </p>
          <h1 id="case-title" className="text-display-hero">
            {title}
          </h1>
          <p className="text-body-m text-muted sm:text-body-l">
            <Swap long={intro} short={introShort} />
          </p>
        </div>
        <MetaGrid items={meta} />
        {actions.length ? (
          <ul className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
            {actions.map((action) => (
              <li key={action.href}>
                <ActionLink action={action} />
              </li>
            ))}
          </ul>
        ) : null}
        {media}
      </div>
    </section>
  );
}

function ActionLink({ action }: { action: CaseAction }) {
  const className = `${action.primary ? pillPrimary : pillSecondary} w-full sm:w-auto`;
  if (action.external) {
    return (
      <a href={action.href} target="_blank" rel="noopener noreferrer" className={className}>
        {action.label}
        <span aria-hidden="true">↗</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={action.href} className={className}>
      {action.label}
    </Link>
  );
}
