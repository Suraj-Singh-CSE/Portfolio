import { certifications, credentialRows, type Certification } from "./content";

function CertLink({ cert, short = false }: { cert: Certification; short?: boolean }) {
  return (
    <a
      href={cert.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`underline-offset-4 transition-colors ${short ? "inline-flex min-h-7 items-center" : ""} hover:text-accent hover:underline motion-reduce:transition-none`}
    >
      {short ? cert.short : cert.name}
      <span aria-hidden="true" className={short ? "ml-1" : "ml-2.5"}>
        ↗
      </span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const th = "py-[18px] pr-6 text-left align-baseline text-mono-m font-normal whitespace-nowrap text-muted";
const td = "py-[18px] align-baseline text-body-l text-text";
const tdDate = "py-[18px] pl-6 text-right align-baseline text-mono-m whitespace-nowrap text-muted";

type Row = { label: string; text: string; date: string };

function PlainRow({ row }: { row: Row }) {
  return (
    <tr className="border-b border-border">
      <th scope="row" className={th}>
        {row.label}
      </th>
      <td className={td}>{row.text}</td>
      <td className={tdDate}>{row.date}</td>
    </tr>
  );
}

const card = "flex flex-col gap-2 rounded-xl border border-border bg-surface p-4";
const cardLabel = "font-mono text-[11px] leading-[1.4] text-muted";

// "04 — Credentials". sm+: a table (label · detail · date) with full-width rules;
// each certificate links to its verify page. Phones: one card per group,
// with every certificate listed in a single card.
export function Credentials() {
  const { education, hackathons, resume } = credentialRows;
  return (
    <>
      <table className="hidden w-full border-collapse border-t border-border sm:table">
        <caption className="sr-only">Education, hackathons, certifications and resume</caption>
        <colgroup>
          <col className="w-[144px] lg:w-[184px]" />
          <col />
          <col />
        </colgroup>
        <thead className="sr-only">
          <tr>
            <th scope="col">Type</th>
            <th scope="col">Detail</th>
            <th scope="col">Date</th>
          </tr>
        </thead>
        <tbody>
          <PlainRow row={education} />
          {hackathons.map((row) => (
            <PlainRow key={row.text} row={row} />
          ))}
          {certifications.map((cert, i) => (
            <tr key={cert.href} className="border-b border-border">
              <th scope="row" className={th}>
                {i === 0 ? "certifications" : <span className="sr-only">certification</span>}
              </th>
              <td className={td}>
                <CertLink cert={cert} />
              </td>
              <td className={tdDate}>{cert.date}</td>
            </tr>
          ))}
          <PlainRow row={resume} />
        </tbody>
      </table>

      <dl className="flex flex-col gap-5 sm:hidden">
        {[education, ...hackathons].map((row) => (
          <div key={row.short} className={card}>
            <dt className={cardLabel}>{row.label}</dt>
            <dd className="text-body-m">{row.short}</dd>
          </div>
        ))}
        <div className={card}>
          <dt className={cardLabel}>certifications</dt>
          <dd>
            <ul className="text-body-m">
              {certifications.map((cert) => (
                <li key={cert.href}>
                  <CertLink cert={cert} short />
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div className={card}>
          <dt className={cardLabel}>{resume.label}</dt>
          <dd className="text-body-m">{resume.short}</dd>
        </div>
      </dl>
    </>
  );
}
