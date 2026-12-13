import type { Metadata } from "next";
import {
  Breadcrumb,
  CaseHero,
  CaseSection,
  CaseText,
  DecisionCards,
  ListColumns,
  MediaPlaceholder,
  Metrics,
  NextProject,
} from "@/components/case";
import { ArchitectureDiagram } from "@/components/case/databridge/ArchitectureDiagram";
import { PipelineExplorer, type PipelineStage } from "@/components/case/databridge/PipelineExplorer";
import { ProblemList, ProblemTable } from "@/components/case/databridge/ProblemTable";
import { caseStudyHref, projects } from "@/lib/projects";
import { site } from "@/lib/site";

const project = projects.find((p) => p.slug === "databridge-ai")!;
const next = projects.find((p) => p.slug === "agrovision")!;

const intro =
  "An AI copilot that turns messy customer data from many systems into one trusted record — with a human approving every important step.";

const path = caseStudyHref(project.slug);

// A page-level openGraph object drops the image inherited from the root
// opengraph-image file, so the shared site image is listed again here.
const ogImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Suraj Singh — I build software that makes complex work easier.",
};

export const metadata: Metadata = {
  title: "DataBridge AI — case study",
  description: intro,
  alternates: { canonical: path },
  openGraph: {
    type: "article",
    url: path,
    siteName: site.name,
    images: [ogImage],
    title: "DataBridge AI — case study",
    description: intro,
  },
  twitter: {
    card: "summary_large_image",
    title: "DataBridge AI — case study",
    description: intro,
    images: [ogImage],
  },
};

const stages: PipelineStage[] = [
  {
    label: "Stage 01",
    title: "Profile",
    desc: "reads each file — types, gaps, formats",
    descShort: "reads each file",
    screen: "[ screenshot: Profile screen ]",
  },
  {
    label: "Stage 02",
    title: "AI Mapping",
    desc: "Gemini suggests column matches; you approve",
    descShort: "Gemini suggests · you approve",
    badge: "human ✓",
    screen: "[ screenshot: AI mapping screen — suggested matches with confidence %, Approve / Edit buttons ]",
  },
  {
    label: "Stage 03",
    title: "Matching",
    desc: "finds the same customer across sources",
    descShort: "finds the same customer",
    screen: "[ screenshot: Matching screen ]",
  },
  {
    label: "Stage 04",
    title: "Golden Records",
    desc: "merges duplicates into one true record",
    descShort: "one true record",
    screen: "[ screenshot: Golden Records screen ]",
  },
  {
    label: "Stage 05",
    title: "SQL Agent",
    desc: "ask questions in plain English",
    descShort: "ask in plain English",
    screen: "[ screenshot: SQL Agent screen ]",
  },
  {
    label: "Stage 06",
    title: "Data Quality",
    desc: "scores completeness and errors",
    descShort: "completeness & errors",
    screen: "[ screenshot: Data Quality screen ]",
  },
  {
    label: "Stage 07",
    title: "Dashboard",
    desc: "the clean picture at a glance",
    descShort: "the clean picture",
    screen: "[ screenshot: Dashboard screen ]",
  },
  {
    label: "Stage 08",
    title: "RAG Assistant",
    desc: "chat with your unified data",
    descShort: "chat with your data",
    screen: "[ screenshot: RAG Assistant screen ]",
  },
];

export default function DataBridgeCaseStudy() {
  return (
    <article>
      <Breadcrumb items={[{ label: "← home", href: "/" }, { label: "work", href: "/#work" }, { label: "databridge-ai" }]} />

      <CaseHero
        eyebrow="Case study · 2026 · Design + Full-stack + AI"
        eyebrowShort="Case study · 2026"
        title={project.name}
        intro={intro}
        meta={[
          { label: "role", value: "Design · Frontend · Backend · AI" },
          { label: "timeline", value: "November 2026" },
          { label: "stack", value: "React · Node · FastAPI · Gemini" },
          { label: "status", value: "Live", accent: true },
        ]}
        actions={[
          ...(project.liveUrl ? [{ label: "Live demo", href: project.liveUrl, external: true, primary: true }] : []),
          ...(project.repoUrl ? [{ label: "GitHub", href: project.repoUrl, external: true }] : []),
        ]}
        media={
          <MediaPlaceholder
            label="[ 20–30s screen recording: upload 3 CSVs → AI mapping → approve → duplicates merge → golden record ]"
            labelShort="demo video · coming soon"
          />
        }
      />

      <CaseSection id="problem" label="01 — The problem" title="Same customer, three different stories.">
        <div className="flex flex-col gap-5 md:gap-10 xl:grid xl:grid-cols-[480fr_784fr] xl:items-start xl:gap-16">
          <div className="flex flex-col gap-5 md:hidden">
            <CaseText>
              CRM, billing and support each store the same person differently — so nobody knows how many customers
              they really have.
            </CaseText>
          </div>
          <div className="hidden max-w-[720px] flex-col gap-5 md:flex">
            <CaseText>
              Companies keep customer data in many systems — CRM, billing, support. Each one spells names differently,
              uses different column names, and leaves gaps. So nobody can answer a simple question like “how many
              customers do we actually have?”
            </CaseText>
            <CaseText muted>
              Cleaning this by hand is slow and error-prone. Fully automatic tools are fast, but people don’t trust
              them. I wanted something in between.
            </CaseText>
          </div>
          <ProblemTable />
          <ProblemList />
        </div>
      </CaseSection>

      <CaseSection
        id="how-it-works"
        label="02 — How it works"
        title="An 8-stage pipeline, one screen per stage."
        titleShort="8 stages, top to bottom."
        intro="Raw files go in on the left, a trusted golden record comes out — and you can talk to the clean data at the end. Click a stage to see its screen."
        introShort={null}
        compactBelow="lg"
      >
        <PipelineExplorer stages={stages} />
      </CaseSection>

      <CaseSection id="decisions" label="03 — Decisions" title="Three choices that shaped it." titleShort="Three choices.">
        <DecisionCards
          items={[
            {
              title: "AI suggests, a human approves.",
              body: "Fully automatic matching is fast but hard to trust. So the AI proposes each column mapping with a confidence score, and a person approves or edits it with one click.",
              bodyShort:
                "The AI proposes each column match with a confidence score; a person approves or edits it in one click.",
              tradeoff: "trade-off: one extra step, much more trust",
            },
            {
              title: "Heavy work runs in the background.",
              body: "Profiling and duplicate matching can take time on big files. They run as Celery jobs in a separate Python (FastAPI) service, so the app shows progress instead of freezing.",
              bodyShort: "Profiling and matching run as Celery jobs, so the app shows progress instead of freezing.",
              tradeoff: "trade-off: more moving parts to deploy",
            },
            {
              title: "Built to run for ₹0.",
              body: "Render free tier, MongoDB Atlas free tier and the Gemini free API. Anyone can try the live demo without me paying for servers.",
              bodyShort: "Free tiers for hosting, database and the Gemini API — anyone can try the live demo.",
              tradeoff: "trade-off: ~30s cold start, API rate limits",
              tradeoffShort: "trade-off: ~30s cold start, rate limits",
            },
          ]}
        />
      </CaseSection>

      <CaseSection id="architecture" label="04 — Architecture" title="How the pieces talk to each other.">
        <ArchitectureDiagram />
      </CaseSection>

      <CaseSection
        id="highlights"
        label="05 — Highlights"
        title="What it does today."
        intro="Numbers below are placeholders — fill them from a real test run before publishing."
      >
        <Metrics
          items={[
            { value: "[N]", label: "source files unified in one run", placeholder: true },
            { value: "[N]", label: "duplicate customers merged", placeholder: true },
            { value: "[N]%", label: "AI mappings accepted without edits", placeholder: true },
            { value: "8", label: "pipeline stages, each with its own screen" },
          ]}
        />
      </CaseSection>

      <CaseSection id="lessons" label="06 — Lessons" title="Lessons from building it.">
        <ListColumns
          columns={[
            {
              label: "Learned",
              items: [
                "Trust is a feature: showing confidence scores mattered more than raw accuracy.",
                "Long tasks belong in background jobs, not in the request.",
                "Free tiers are great for demos — design around cold starts and rate limits.",
              ],
            },
            {
              label: "Next",
              items: [
                "Add more source types (Google Sheets, SQL databases).",
                "Let users tune the matching rules and see why two records matched.",
                "Export the golden records back to the original systems.",
              ],
            },
          ]}
        />
      </CaseSection>

      <NextProject name={next.name} href={caseStudyHref(next.slug)} />
    </article>
  );
}
