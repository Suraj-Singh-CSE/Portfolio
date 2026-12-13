// "Same customer, three stories" example for the DataBridge Problem section.
// md+: a real data table. Phones: one compact card per source.

const columns = ["source", "name", "email", "phone", "city"] as const;

const rows = [
  { source: "crm.csv", name: "suraj singh", email: "suraj.s@mail.com", phone: "98xxx 12345", city: "BLR" },
  { source: "billing.xlsx", name: "S. Singh", email: "—", phone: "+91 98xxx12345", city: "Bengaluru" },
  { source: "support.json", name: "SURAJ SINGH", email: "suraj.s@mail.com", phone: "—", city: "Bangalore" },
];

const mobileRows = [
  { source: "crm.csv", value: "suraj singh · BLR" },
  { source: "billing.xlsx", value: "S. Singh · Bengaluru" },
  { source: "support.json", value: "SURAJ SINGH · Bangalore" },
];

export function ProblemTable() {
  return (
    <div className="hidden overflow-x-auto rounded-xl border border-border bg-surface md:block">
      <table className="w-full caption-bottom border-collapse xl:table-fixed text-left">
        <caption className="bg-accent-soft px-4 py-3.5 text-left font-mono text-[11px] leading-[1.4] text-accent">
          → one person, 3 spellings, 3 column formats, missing values
        </caption>
        <thead className="bg-sunken">
          <tr>
            {columns.map((c) => (
              <th
                key={c}
                scope="col"
                className="border-b border-border px-4 py-3.5 font-mono text-[11px] leading-[1.4] font-normal tracking-[0.08em] text-muted"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.source} className="border-b border-border last:border-b-0">
              <th scope="row" className="whitespace-nowrap px-4 py-3.5 text-mono-m font-normal text-muted">
                {r.source}
              </th>
              {[r.name, r.email, r.phone, r.city].map((v, i) => (
                <td key={i} className="whitespace-nowrap px-4 py-3.5 text-mono-m text-text">
                  {v === "—" ? (
                    <>
                      <span aria-hidden="true" className="text-muted">
                        —
                      </span>
                      <span className="sr-only">missing</span>
                    </>
                  ) : (
                    v
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ProblemList() {
  return (
    <ul aria-label="The same customer in three systems" className="flex flex-col gap-5 md:hidden">
      {mobileRows.map((r) => (
        <li
          key={r.source}
          className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface p-4"
        >
          <span className="font-mono text-[11px] leading-[1.4] text-muted">{r.source}</span>
          <span className="text-right text-mono-m text-text">{r.value}</span>
        </li>
      ))}
    </ul>
  );
}
