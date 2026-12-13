/*
 * Case-study kit — building blocks for /work/<slug>/ pages.
 * Server Components (except where noted); tokens only, so light/dark just works.
 * Reference page: src/app/work/databridge-ai/page.tsx.
 *
 * Page skeleton:
 *   <Breadcrumb items={[{ label: "← home", href: "/" }, { label: "work", href: "/#work" }, { label: slug }]} />
 *   <CaseHero … />
 *   <CaseSection id="problem" label="01 — The problem" title="…"> … </CaseSection>
 *   …more CaseSections…
 *   <NextProject name="…" href={caseStudyHref("…")} />
 *
 * Breakpoints: phone layout < 640 (sm); desktop layout from 1024 (lg).
 * Most "…Short" props are the phone copy from the mobile Figma frames.
 *
 * Breadcrumb      items: { label, href? }[] — last item = current page (aria-current).
 * CaseHero        eyebrow, eyebrowShort?, title (the page <h1>), intro, introShort?,
 *                 meta: MetaItem[], actions: { label, href, external?, primary? }[],
 *                 media?: ReactNode (usually <MediaPlaceholder/>). External actions get
 *                 "↗", target=_blank, rel=noopener and an sr-only "(opens in a new tab)".
 * MetaGrid        items: { label, value, valueShort?, accent? }[] — <dl>; 2×N on phones,
 *                 one row on sm+. (Used by CaseHero; exported for reuse.)
 * MediaPlaceholder label (sm+ text), labelShort? (phone text), chrome? (40px top bar,
 *                 default true), barLabel? (accent text in the bar), aspectClass?
 *                 (default "sm:aspect-[1328/720]"), mobileHeightClass? (default "h-[220px]"),
 *                 showOnMobile?, id?. Keep "[ … ]" / "· coming soon" copy as written.
 * CaseSection     id, label ("01 — The problem"), title, titleShort?, intro?, introShort?
 *                 (null = hide on phones), compactBelow? ("sm" | "md" | "lg", where the short
 *                 copy stops), spacing? ("default" 112px = DataBridge, "compact" 104px =
 *                 AgroVision / Elite), children. Renders the section <h2>.
 * TwoColText      left, right: string | ReactNode — two 600px columns, 64px apart (lg+).
 * CaseText        children, muted? — a 17px body paragraph (15px on phones).
 * NodeCard        label, title, desc?, active?, badge? — one diagram card (hero-graph look).
 *                 as="button" + onClick/pressed/controls for interactive use.
 * StepFlow        steps: { label, title, desc, descShort?, badge?, active? }[], ariaLabel,
 *                 columns? (default min(n,4); more steps snake into the next row),
 *                 gap? (edge length px, default 56), rowGap? (default 112),
 *                 mobile? ("cards" = stacked cards, AgroVision/Elite; "trunk" = compact cards
 *                 on a vertical line, DataBridge). Interactive (client parent only):
 *                 selectedIndex + onSelect(i) + controls (panel id). The edge leading INTO the
 *                 active step is drawn in accent. Desktop graph shows from lg.
 * StackLine       label ("STACK" / "BUILT WITH"), value ("React · Node · …"), className?.
 *                 Stack several with gap-10 between them (Elite has two).
 * DecisionCards   items: { title, body, bodyShort?, tradeoff?, tradeoffShort? }[] — numbered
 *                 cards, one row on desktop (2 or 3 columns), titles are <h3>.
 * Metrics         items: { value, label, placeholder? }[] — big numbers under top rules;
 *                 accent value, or muted when `placeholder` (e.g. "[N]"). 2 cols on phones.
 * ArrowList       items: ReactNode[], divided? — accent "→" bullets.
 * Highlights      items: ReactNode[] — ArrowList in Highlights style (max 880px).
 * ListColumns     columns: { label, items }[] — labelled divided lists side by side (Lessons).
 * ComingSoonActions labels: string[] — greyed, non-link "coming soon" pills for hero
 *                 actions without a URL yet (place them in CaseHero `media`).
 * NextProject     name, href — "NEXT PROJECT / Name →" + "or ← back to home" (sm+).
 * caseContainer   class string for the 1440px page container (px-5 / md:px-14).
 * Swap            long, short?, at? — show `short` below a breakpoint, `long` above.
 */
export { Breadcrumb, type Crumb } from "./Breadcrumb";
export { CaseHero, type CaseAction } from "./CaseHero";
export { MetaGrid, type MetaItem } from "./MetaGrid";
export { MediaPlaceholder } from "./MediaPlaceholder";
export { CaseSection } from "./CaseSection";
export { TwoColText, CaseText } from "./TwoColText";
export { NodeCard, type NodeCardProps } from "./NodeCard";
export { StepFlow, type FlowStep } from "./StepFlow";
export { StackLine } from "./StackLine";
export { DecisionCards, type Decision } from "./DecisionCards";
export { Metrics, type Metric } from "./Metrics";
export { ArrowList, Highlights, ListColumns, type ListColumn } from "./ArrowList";
export { NextProject } from "./NextProject";
export { caseContainer, Swap, type Breakpoint } from "./shared";
export { ComingSoonActions } from "./ComingSoonActions";
