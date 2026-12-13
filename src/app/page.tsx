import { AboutPreview } from "@/components/home/AboutPreview";
import { Contact } from "@/components/home/Contact";
import { Hero } from "@/components/home/Hero";
import { HowIWork } from "@/components/home/HowIWork";
import { SelectedWork } from "@/components/home/SelectedWork";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Home page = stack of sections. Each section lives in its own file
// so different people can work on them without clashing.
export default function Home() {
  return (
    <>
      <Hero />
      <HowIWork />
      <SelectedWork />
      <AboutPreview />
      <Contact />
    </>
  );
}
