import { Layers, PenTool, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { Section } from "@/components/Section";

type Principle = {
  icon: LucideIcon;
  title: string;
  body: string;
  tags: string[];
};

const principles: Principle[] = [
  {
    icon: PenTool,
    title: "Clear by design",
    body: "Interfaces people understand in seconds and can use with confidence.",
    tags: ["figma", "react", "accessibility"],
  },
  {
    icon: Layers,
    title: "End to end",
    body: "I connect the interface, backend, data, and deployment into one working product.",
    tags: ["node", "express", "mongodb", "fastapi"],
  },
  {
    icon: ShieldCheck,
    title: "Secure by default",
    body: "Input validation, proper access control and protected user data — built in from day one.",
    tags: ["auth", "validation", "owasp basics"],
  },
  {
    icon: Sparkles,
    title: "AI with purpose",
    body: "I use AI when it solves a real problem — not just to add a feature.",
    tags: ["python", "ml", "llm", "rag"],
  },
];

// "01 — How I work": four principle cards.
// Mobile: one card per row, icon left of the text, no tag line.
// Tablet: 2×2 grid. Desktop: four in a row.
export function HowIWork() {
  return (
    <Section
      id="how-i-work"
      label="01 — How I work"
      title="Understand first. Build what’s needed."
      intro="I find what needs to work better, then build a practical solution around its users."
    >
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {principles.map(({ icon: Icon, title, body, tags }) => (
          <li
            key={title}
            className="flex items-center gap-3.5 rounded-[14px] border border-border bg-surface p-4 sm:flex-col sm:items-start sm:p-6"
          >
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-[10px] border border-accent-line bg-accent-soft text-accent sm:size-10"
            >
              <Icon className="size-[18px]" strokeWidth={1.75} />
            </span>
            <div className="flex min-w-0 flex-col gap-1 sm:gap-3.5">
              <h3 className="text-body-l font-medium tracking-[-0.01em] sm:text-heading-s">{title}</h3>
              <p className="text-body-m text-muted">{body}</p>
              <p className="hidden font-mono text-[11px] leading-[1.4] text-muted sm:block">
                {tags.join(" · ")}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
