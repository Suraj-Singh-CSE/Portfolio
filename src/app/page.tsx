import { site } from "@/lib/site";

// Day 1: the real hero text on the dot grid.
// The pipeline graph (Source → projects → Sink) is added on Day 2.
export default function Home() {
  return (
    <section className="bg-dot-grid">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 pb-24 pt-14 md:grid-cols-[1fr_360px] md:items-end md:px-14 md:pb-32 md:pt-24">
        <h1 className="text-display-xl max-w-[16ch] text-balance md:text-display-hero">
          I build software that makes complex work easier.
        </h1>
        <div className="flex flex-col gap-5">
          <p className="text-body-m text-muted">
            I’m Suraj, a software developer in Bangalore. I build practical
            web, data, and AI solutions around what each problem needs.
          </p>
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-accent-line bg-accent-soft px-3.5 py-2 text-mono-m text-accent">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            status: open to work
            <span className="sr-only"> — {site.status}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
