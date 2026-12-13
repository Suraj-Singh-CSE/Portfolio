import { Hero } from "@/components/home/Hero";
import { HowIWork } from "@/components/home/HowIWork";
import { SelectedWork } from "@/components/home/SelectedWork";

// Home page = stack of sections. Each section lives in its own file
// so different people can work on them without clashing.
export default function Home() {
  return (
    <>
      <Hero />
      <HowIWork />
      <SelectedWork />
    </>
  );
}
