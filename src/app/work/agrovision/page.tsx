import type { Metadata } from "next";
import {
  Breadcrumb,
  CaseHero,
  CaseSection,
  CaseText,
  DecisionCards,
  Highlights,
  MediaPlaceholder,
  Metrics,
  NextProject,
  StackLine,
  StepFlow,
  TwoColText,
} from "@/components/case";
import { ComingSoonActions } from "@/components/case/agrovision/ComingSoonActions";
import { caseStudyHref, projects } from "@/lib/projects";
import { site } from "@/lib/site";

const project = projects.find((p) => p.slug === "agrovision")!;
const next = projects.find((p) => p.slug === "elite-cloak-room")!;

const intro =
  "An all-in-one, farmer-friendly web platform: upload a photo of an affected leaf to detect the disease, choose an organic or inorganic treatment and follow it step by step — plus crop recommendations and live weather.";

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
  title: "AgroVision — case study",
  description: intro,
  alternates: { canonical: path },
  openGraph: {
    type: "article",
    url: path,
    siteName: site.name,
    images: [ogImage],
    title: "AgroVision — case study",
    description: intro,
  },
  twitter: {
    card: "summary_large_image",
    title: "AgroVision — case study",
    description: intro,
    images: [ogImage],
  },
};

export default function AgroVisionCaseStudy() {
  return (
    <article>
      <Breadcrumb items={[{ label: "← home", href: "/" }, { label: "work", href: "/#work" }, { label: "agrovision" }]} />

      <CaseHero
        eyebrow="Case study · 2024 · Smart India Hackathon"
        title={project.name}
        intro={intro}
        meta={[
          { label: "role", value: "Led design, full-stack & a team of 6" },
          { label: "timeline", value: "Mar – Oct 2024" },
          { label: "event", value: "SIH 2024 · Gear Up S3 · 36 hrs" },
          { label: "result", value: "Cleared internal round 1", accent: true },
        ]}
        // No public repo or video yet, so the actions are rendered as non-link
        // "coming soon" pills inside the media slot (same spot and spacing).
        actions={[]}
        media={
          <>
            <ComingSoonActions labels={["GitHub", "Demo video"]} />
            <MediaPlaceholder
              chrome={false}
              aspectClass="sm:aspect-[1328/640]"
              label="[ hero visual: leaf photo → “Early blight · 94%” → Organic / Inorganic → step-by-step plan, “results in ~7 days” ]"
              labelShort="demo video · coming soon"
            />
          </>
        }
      />

      <CaseSection
        id="problem"
        label="01 — The problem"
        title="Disease spotted late means a lost harvest."
        spacing="compact"
      >
        <TwoColText
          left="Many farmers notice a crop disease only after it has spread. Experts are not always nearby, and generic advice ignores the local weather."
          right={
            <CaseText muted>
              We built one platform a farmer can use from a phone in the field: diagnose the problem, choose a
              treatment, and decide what to grow next.
            </CaseText>
          }
        />
      </CaseSection>

      <CaseSection
        id="how-it-works"
        label="02 — How it works"
        title="Four steps, from sick leaf to healthy crop."
        spacing="compact"
      >
        <StepFlow
          ariaLabel="How AgroVision works"
          columns={4}
          gap={56}
          mobile="cards"
          steps={[
            { label: "Step 01", title: "Snap", desc: "photo of the affected leaf" },
            { label: "Step 02", title: "Detect", desc: "our model names the disease + confidence", active: true },
            { label: "Step 03", title: "Choose a path", desc: "organic or inorganic — then pick a method" },
            { label: "Step 04", title: "Follow the plan", desc: "step-by-step care, with the days until you see results" },
          ]}
        />
        <StackLine
          className="mt-7 sm:mt-10"
          label="Stack"
          value="TensorFlow model trained on our own image dataset · OpenCV · Weather API · React · Node/Express · MongoDB"
        />
        <p className="mt-7 max-w-[820px] text-body-m text-muted sm:mt-10">
          How we built the model: we researched the crop diseases farmers face most, collected images for each one, and
          trained our own TensorFlow image-classification model — it reached 95%+ accuracy.
        </p>
      </CaseSection>

      <CaseSection id="decisions" label="03 — Decisions" title="Why it works the way it does." spacing="compact">
        <DecisionCards
          items={[
            {
              title: "Photo first, not forms.",
              body: "Typing symptoms is slow and unreliable in the field. One photo is faster and gives the model real evidence.",
            },
            {
              title: "Show confidence, not just a label.",
              body: "A percentage tells the farmer how sure the model is — and when to ask an expert instead.",
            },
          ]}
        />
      </CaseSection>

      <CaseSection id="highlights" label="04 — Highlights" title="Built end to end in 36 hours." spacing="compact">
        {/* The phone design stacks the three metrics in one column (16px apart). */}
        <div className="[&>dl]:grid-cols-1 [&>dl]:gap-y-4 sm:[&>dl]:grid-cols-3 sm:[&>dl]:gap-y-6">
          <Metrics
            items={[
              { value: "36", label: "hour build at SIH 2024" },
              { value: "R1", label: "cleared the internal round" },
              { value: "95%+", label: "disease-detection accuracy from our own model" },
            ]}
          />
        </div>
        <Highlights
          className="mt-10"
          items={[
            "Built the whole platform in a 36-hour hackathon — disease detection, treatment plans, crop recommendations and live weather in one place.",
            "Trained our own TensorFlow model on an image dataset we collected for each disease — 95%+ accuracy.",
            "Designed for farmers, not experts: photo first, an organic or inorganic choice, and a day-by-day care plan.",
            "Led design, full-stack and a team of 6 to clear the SIH 2024 internal round 1.",
          ]}
        />
      </CaseSection>

      <NextProject name={next.name} href={caseStudyHref(next.slug)} />
    </article>
  );
}
