import { site } from "@/lib/site";
import { pillPrimary, pillSecondary } from "@/components/ui/pill";
import { CopyEmailButton } from "./contact/CopyEmailButton";

const socials = [
  { href: site.linkedin, label: "LinkedIn" },
  { href: site.github, label: "GitHub" },
];

function SocialLink({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${pillSecondary} ${className}`}
    >
      {label}
      <span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

// "04 — Contact". Same frame as <Section>, but with a bigger, standalone heading.
// ≥640: copy-email pill (client) + LinkedIn + GitHub in a row.
// <640: full-width "Email me" mailto pill, then LinkedIn/GitHub side by side.
export function Contact({ label = "04 — Contact" }: { label?: string } = {}) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-20 border-t border-border"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-14 md:py-24">
        <p className="text-mono-label text-accent">{label}</p>
        <h2
          id="contact-title"
          className="mt-4 text-heading-m min-[390px]:text-[2rem] sm:mt-12 sm:text-display-xl"
        >
          Let’s build something useful.
        </h2>
        <p className="mt-4 max-w-[640px] text-body-m text-muted sm:mt-12 sm:text-body-l">
          Open to software roles and freelance projects. Have one in mind? Let’s talk.
        </p>

        {/* Phone: tap opens the mail app directly. */}
        <div className="mt-6 flex flex-col gap-3 sm:hidden">
          <a href={`mailto:${site.email}`} className={`${pillPrimary} w-full`}>
            Email me<span aria-hidden="true">↗</span>
          </a>
          <div className="grid grid-cols-2 gap-3">
            {socials.map((s) => (
              <SocialLink key={s.label} {...s} className="w-full" />
            ))}
          </div>
        </div>

        {/* Tablet & desktop: click copies (most people use web mail). */}
        <div className="mt-12 hidden flex-wrap items-center gap-3 sm:flex">
          <CopyEmailButton email={site.email} />
          {socials.map((s) => (
            <SocialLink key={s.label} {...s} className="" />
          ))}
        </div>
      </div>
    </section>
  );
}
