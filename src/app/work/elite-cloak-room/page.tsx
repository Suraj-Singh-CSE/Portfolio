import type { Metadata } from "next";
import {
  Breadcrumb,
  CaseHero,
  CaseSection,
  CaseText,
  DecisionCards,
  Highlights,
  Metrics,
  NextProject,
  StackLine,
  StepFlow,
  TwoColText,
} from "@/components/case";
import { ComingSoonActions } from "@/components/case/elite/ComingSoonActions";
import { EliteLandingMock } from "@/components/case/elite/EliteLandingMock";
import { caseStudyHref, projects } from "@/lib/projects";
import { site } from "@/lib/site";

const project = projects.find((p) => p.slug === "elite-cloak-room")!;
const next = projects.find((p) => p.slug === "databridge-ai")!;

const intro =
  "A storage service for LPU students: when hostels must be vacated, we pick up extra luggage, keep it in our warehouse, and bring it back when you return.";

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
  title: "Elite Cloak Room — case study",
  description: intro,
  alternates: { canonical: path },
  openGraph: {
    type: "article",
    url: path,
    siteName: site.name,
    images: [ogImage],
    title: "Elite Cloak Room — case study",
    description: intro,
  },
  twitter: {
    card: "summary_large_image",
    title: "Elite Cloak Room — case study",
    description: intro,
    images: [ogImage],
  },
};

export default function EliteCloakRoomCaseStudy() {
  return (
    <article>
      <Breadcrumb
        items={[{ label: "← home", href: "/" }, { label: "work", href: "/#work" }, { label: "elite-cloak-room" }]}
      />

      <CaseHero
        eyebrow="Case study · Startup · 1st Runner-Up"
        title={project.name}
        intro={intro}
        meta={[
          { label: "role", value: "Led design, full-stack & a team of 4–5" },
          { label: "timeline", value: "Apr 2024 → 2025" },
          { label: "result", value: "1st Runner-Up · Code Carvan 2.0", accent: true },
          { label: "status", value: "Startup — launching soon" },
        ]}
        // No public Figma or GitHub URL yet: the pills are rendered as
        // non-interactive "coming soon" items in the media slot instead.
        actions={[]}
        media={
          <>
            <ComingSoonActions labels={["Figma design", "GitHub"]} />
            <EliteLandingMock description="Screen from the original Elite Cloak Room Figma design: the landing page with the headline “Quick & Reliable Cloak Room Solution.” and a “Book a slot” button." />
          </>
        }
      />

      <CaseSection
        id="problem"
        label="01 — The problem"
        title="Big campus, heavy bags, nowhere safe to keep them."
        spacing="compact"
      >
        <TwoColText
          left="At the end of each semester — especially before the summer break — students must vacate their hostel rooms. Most have extra luggage they don’t want to carry home, and no safe place to keep it. Breaks and hostel changes bring the same problem."
          right={
            <CaseText muted>
              We pick up those bags from the hostel, keep them safe in our warehouse, and bring them back when students
              return — after one month or two, no issue. Students travel home light.
            </CaseText>
          }
        />
      </CaseSection>

      <CaseSection
        id="how-it-works"
        label="02 — How it works"
        title="Four steps — and students travel home light."
        spacing="compact"
      >
        <div className="lg:pb-3 lg:pt-5">
          <StepFlow
            ariaLabel="How the service works"
            columns={4}
            gap={56}
            mobile="cards"
            steps={[
              { label: "Step 01", title: "Book", desc: "pick a pick-up slot online" },
              { label: "Step 02", title: "Pick-up", desc: "we collect the bags from your hostel", active: true },
              { label: "Step 03", title: "Store & pack", desc: "kept safe in our warehouse · packing on request" },
              { label: "Step 04", title: "Return", desc: "delivered back when you’re on campus again" },
            ]}
          />
        </div>
        <div className="mt-7 flex flex-col gap-7 sm:mt-10 sm:gap-10">
          <StackLine label="Built with" value="Figma · React · Node.js · Express · MongoDB · REST APIs" />
          <StackLine
            label="Planned for relaunch"
            value="Next.js · Node/Express · MongoDB Atlas · Razorpay payments · QR bag tags · WhatsApp updates"
          />
        </div>
      </CaseSection>

      <CaseSection id="decisions" label="03 — Decisions" title="How we built it in a hackathon." spacing="compact">
        <DecisionCards
          items={[
            {
              title: "Design first, in Figma.",
              body: "I designed the full landing page and flow in Figma before writing code, so the team could build fast during the hackathon without arguing about screens.",
            },
            {
              title: "MERN for speed.",
              body: "One language (JavaScript) across React, Node/Express and MongoDB let a small team ship a working demo inside the hackathon time.",
            },
          ]}
        />
      </CaseSection>

      <CaseSection
        id="highlights"
        label="04 — Highlights"
        title="From a hackathon idea to a student startup."
        spacing="compact"
      >
        {/* Phones: one metric per row, as in the mobile design. */}
        <div className="max-sm:[&>dl]:grid-cols-1 max-sm:[&>dl]:gap-y-4">
          <Metrics
            items={[
              { value: "2nd", label: "place overall — 1st Runner-Up at Code Carvan 2.0, LPU" },
              { value: "5", label: "panels built: user · admin · pick-up & delivery · warehouse · sales & marketing" },
              { value: "→", label: "launching soon as a services company — with more planned as it grows" },
            ]}
          />
        </div>
        <Highlights
          className="mt-7 sm:mt-10"
          items={[
            "Spotted a real campus problem: every summer, students must vacate their hostels and have nowhere safe to leave extra luggage.",
            "Shaped it into a complete service — online booking, hostel pick-up, warehouse storage, packing and return.",
            "Designed every flow in Figma first, then built the full MERN platform with a team of 4–5: user, admin, pick-up & delivery, warehouse management, and sales & marketing panels.",
            "Won 1st Runner-Up at Code Carvan 2.0, LPU — and now getting ready to launch it as a real service.",
          ]}
        />
      </CaseSection>

      <NextProject name={next.name} href={caseStudyHref(next.slug)} />
    </article>
  );
}
