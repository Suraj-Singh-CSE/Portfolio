import { site } from "@/lib/site";

// OWNER: helper 1A — hero headline + pipeline graph.
export function Hero() {
  return (
    <section aria-label="Introduction" className="bg-dot-grid">
      <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 md:px-14 md:pt-16">
        <h1 className="text-display-l md:text-display-xl">
          I build software that makes complex work easier.
        </h1>
        <p className="mt-5 text-body-m text-muted">
          I’m Suraj, a software developer in Bangalore. I build practical web,
          data, and AI solutions around what each problem needs.
        </p>
        <p className="sr-only">{site.status}</p>
      </div>
    </section>
  );
}
