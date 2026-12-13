import { now } from "./content";

// "01 — Now": three cards. Phones: stacked, lowercase muted labels.
// sm+: uppercase accent labels; three in a row from lg.
export function NowCards() {
  return (
    <ul className="grid gap-5 lg:grid-cols-3 lg:gap-6">
      {now.map((item) => (
        <li
          key={item.label}
          className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-4 sm:gap-3 sm:rounded-[14px] sm:p-6"
        >
          <h3 className="font-mono text-[11px] leading-[1.4] text-muted sm:text-mono-label sm:text-accent">
            {item.label}
          </h3>
          <p className="text-body-m sm:text-body-l">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
