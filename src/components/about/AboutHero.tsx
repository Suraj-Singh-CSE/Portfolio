import { caseContainer } from "@/components/case";
import { bio } from "./content";

// Hero: "ABOUT" + the page <h1>, bio, status chip and the portrait.
// Phones/tablets: heading bottom-aligned on the left, small photo on the right, bio below.
// Desktop (lg+): text column on the left, framed photo card ("SOURCE · suraj.jpg") on the right.
export function AboutHero() {
  return (
    <section
      aria-labelledby="about-title"
      className={`${caseContainer} pb-12 pt-8 sm:pb-20 sm:pt-10 lg:pb-26 lg:pt-14`}
    >
      <div className="grid grid-cols-[minmax(0,1fr)_120px] gap-x-4 gap-y-5 sm:grid-cols-[minmax(0,1fr)_200px] sm:gap-x-10 sm:gap-y-8 lg:grid-cols-[minmax(0,1fr)_354px] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-6">
        <div className="flex flex-col gap-2.5 self-end lg:gap-6 lg:self-start">
          <p className="text-mono-label text-accent">About</p>
          <h1
            id="about-title"
            className="text-[2.75rem] leading-[1.04] font-medium tracking-[-0.03em] sm:text-display-hero"
          >
            Hi, I’m Suraj.
          </h1>
        </div>

        <figure className="col-start-2 row-start-1 lg:row-span-2 lg:flex lg:flex-col lg:gap-3.5 lg:self-start lg:rounded-[14px] lg:border lg:border-border lg:bg-surface lg:p-4">
          {/* Plain <img>: the site is a static export with unoptimized images. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/suraj.webp"
            width={413}
            height={531}
            alt="Suraj Singh"
            className="block h-[148px] w-full rounded-xl border border-accent-line object-cover object-top sm:h-[247px] lg:h-[360px] lg:rounded-lg lg:border-0"
          />
          <figcaption className="hidden items-center gap-2 font-mono text-[11px] leading-[1.4] tracking-[0.16em] text-muted lg:flex">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            SOURCE · suraj.jpg
          </figcaption>
        </figure>

        <div className="col-span-2 flex flex-col items-start gap-5 lg:col-span-1 lg:gap-6">
          <p className="max-w-[720px] text-body-m sm:text-body-l">
            {bio.first}
            <span className="sm:hidden">{bio.firstShortTail}</span>
          </p>
          <p className="hidden max-w-[720px] text-body-l text-muted sm:block">{bio.second}</p>
          <p className="inline-flex items-center gap-2 rounded-full border border-accent-line bg-accent-soft px-3 py-[7px] text-mono-m text-accent">
            <span aria-hidden="true" className="size-[7px] rounded-full bg-accent" />
            status: open to work
          </p>
        </div>
      </div>
    </section>
  );
}
