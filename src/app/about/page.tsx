import type { Metadata } from "next";
import { Breadcrumb, CaseSection } from "@/components/case";
import { AboutHero } from "@/components/about/AboutHero";
import { NowCards } from "@/components/about/NowCards";
import { Journey } from "@/components/about/Journey";
import { Toolbox } from "@/components/about/Toolbox";
import { Credentials } from "@/components/about/Credentials";
import { Hobbies } from "@/components/about/Hobbies";
import { Contact } from "@/components/home/Contact";
import { bio } from "@/components/about/content";
import { site } from "@/lib/site";

const path = "/about/";
const description = `${bio.first}${bio.firstShortTail}`;

// A page-level openGraph object drops the image inherited from the root
// opengraph-image file, so the shared site image is listed again here.
const ogImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Suraj Singh — I build software that makes complex work easier.",
};

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "profile",
    url: path,
    siteName: site.name,
    images: [ogImage],
    title: `About · ${site.name}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `About · ${site.name}`,
    description,
    images: [ogImage],
  },
};

export default function AboutPage() {
  return (
    <article>
      <Breadcrumb items={[{ label: "← home", href: "/" }, { label: "about" }]} />

      <AboutHero />

      <CaseSection id="now" label="01 — Now" title="What I’m doing right now." spacing="compact">
        <NowCards />
      </CaseSection>

      <CaseSection id="journey" label="02 — Journey" title="The pipeline so far." spacing="compact">
        <Journey />
      </CaseSection>

      <CaseSection id="toolbox" label="03 — Toolbox" title="What I build with." spacing="compact">
        <Toolbox />
      </CaseSection>

      <CaseSection id="credentials" label="04 — Credentials" title="The paper trail." spacing="compact">
        <Credentials />
      </CaseSection>

      <CaseSection
        id="off-the-keyboard"
        label="05 — Off the keyboard"
        title="Off the keyboard."
        spacing="compact"
      >
        <Hobbies />
      </CaseSection>

      <Contact label="06 — Contact" />
    </article>
  );
}
