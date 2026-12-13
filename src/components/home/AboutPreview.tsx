import Link from "next/link";
import { Section } from "@/components/Section";
import { site } from "@/lib/site";

const details: { label: string; value: string; accent?: boolean }[] = [
  { label: "education", value: "B.Tech CSE · Lovely Professional University · 2026" },
  { label: "recognition", value: "1st Runner-Up · Code Carvan 2.0, LPU · 2024" },
  { label: "hackathon", value: "Smart India Hackathon 2024 · cleared internal round 1" },
  { label: "stack", value: "TypeScript · React · Node.js · Python · FastAPI · MongoDB" },
  { label: "availability", value: site.status, accent: true },
  // Plain text until the PDF exists.
  { label: "resume", value: "resume.pdf [coming soon]" },
];

// "03 — About": short bio + a details table.
// Phone (<640): shortened first paragraph + link only. Tablet: bio, then table.
// Desktop (≥1024): bio (max 600px) and table side by side, 80px apart.
export function AboutPreview() {
  return (
    <Section id="about-me" label="03 — About" title="Hi, I’m Suraj.">
      <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[minmax(0,600px)_minmax(0,1fr)] lg:items-start lg:gap-20">
        <div className="flex flex-col items-start gap-5">
          <p className="text-body-m sm:text-body-l">
            I’m a 2026 Computer Science graduate from Lovely Professional University, now living in
            Bangalore. I enjoy turning everyday challenges into useful software
            <span className="sm:hidden">.</span>
            <span className="hidden sm:inline">
              , whether that calls for a web product, a data workflow, or an AI feature.
            </span>
          </p>
          <p className="hidden text-body-l text-muted sm:block">
            Off the keyboard, I’m on a long ride somewhere new, out on a cricket pitch, or deep in a
            game of chess.
          </p>
          <Link
            href="/about/"
            className="mt-1 text-mono-m text-accent underline-offset-4 hover:underline"
          >
            More about me<span aria-hidden="true">&nbsp;→</span>
          </Link>
        </div>

        <dl className="hidden sm:block">
          {details.map(({ label, value, accent }) => (
            <div
              key={label}
              className="grid grid-cols-[120px_minmax(0,1fr)] items-baseline gap-6 border-t border-border py-4 last:border-b"
            >
              <dt className="text-mono-m text-muted">{label}</dt>
              <dd className={`text-body-m ${accent ? "text-accent" : "text-text"}`}>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
