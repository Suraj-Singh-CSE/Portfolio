import type { Slug } from "./layout";

/*
 * Detail panels revealed when a node opens. Both are aria-hidden at the call
 * site: they repeat what the case study / about page says, so the link's
 * accessible name stays short. Sizes use `--u` (1px on mobile, `--t` on lg).
 */

type Row = { from: string; to: string; note: string };

const PREVIEWS: Record<Slug, { caption: string; rows: [Row, Row] }> = {
  "databridge-ai": {
    caption: "ai mapping · crm.csv",
    rows: [
      { from: "cust_name", to: "full_name", note: "96%" },
      { from: "e_mail", to: "email", note: "99%" },
    ],
  },
  agrovision: {
    caption: "crop scan · leaf_0423.jpg",
    rows: [
      { from: "disease", to: "early_blight", note: "94%" },
      { from: "weather", to: "rain_tomorrow", note: "82%" },
    ],
  },
  "elite-cloak-room": {
    caption: "booking · 2 bags · block 34",
    rows: [
      { from: "pick_up", to: "today_6pm", note: "next" },
      { from: "drop_off", to: "on_request", note: "—" },
    ],
  },
};

const u = (n: number) => `calc(${n}*var(--u))`;
const pill = "rounded-[calc(5*var(--u))] border px-[calc(8*var(--u))] py-[calc(5*var(--u))] whitespace-nowrap";
// The "loop": once the card opens, the mapped values arrive one after another.
const arrive =
  "opacity-0 translate-x-[calc(-4*var(--u))] transition-[opacity,translate] duration-300 ease-out group-data-open/node:opacity-100 group-data-open/node:translate-x-0";

export function MiniPreview({ slug }: { slug: Slug }) {
  const p = PREVIEWS[slug];
  return (
    <span
      className="flex flex-col justify-center gap-[calc(5*var(--u))] rounded-[6px] border border-border bg-sunken px-[calc(10*var(--u))] font-mono leading-[1.4] text-[length:calc(11*var(--u))]"
      style={{ height: u(98) }}
    >
      <span className="mb-[calc(1*var(--u))] text-[length:calc(10*var(--u))] text-muted">{p.caption}</span>
      {p.rows.map((row, i) => (
        <span
          key={row.from}
          className="grid items-center justify-start"
          style={{ gridTemplateColumns: `${u(98)} ${u(16)} auto auto`, columnGap: 0 }}
        >
          <span className={`${pill} justify-self-start border-border bg-surface text-text`}>{row.from}</span>
          <span className="text-accent">→</span>
          <span
            className={`${pill} ${arrive} justify-self-start border-accent-line bg-accent-soft text-accent`}
            style={{ transitionDelay: `${120 + i * 140}ms` }}
          >
            {row.to}
          </span>
          <span
            className={`${arrive} pl-[calc(10*var(--u))] text-muted`}
            style={{ transitionDelay: `${200 + i * 140}ms` }}
          >
            {row.note}
          </span>
        </span>
      ))}
    </span>
  );
}

const t = (n: number) => `calc(${n}*var(--t))`;

/** Desktop-only "about me" card the source node expands into (hero x40 y296, 320×448). */
export function SourceAbout() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 hidden flex-col opacity-0 transition-opacity duration-250 ease-out lg:flex lg:group-data-open/node:opacity-100"
      style={{ width: t(320), height: t(448), padding: `${t(22)} ${t(20)} ${t(24)}` }}
    >
      <span
        className="flex items-center text-muted uppercase font-mono"
        style={{ gap: t(8), fontSize: t(11), letterSpacing: "0.16em", lineHeight: 1.4 }}
      >
        <span className="shrink-0 rounded-full bg-accent" style={{ width: t(6), height: t(6) }} />
        Source · About me
      </span>
      <span className="font-medium tracking-[-0.01em] text-text" style={{ marginTop: t(14), fontSize: t(24), lineHeight: 1.25 }}>
        Hi, I’m Suraj.
      </span>
      <span className="text-muted" style={{ marginTop: t(12), fontSize: t(15), lineHeight: 1.5 }}>
        2026 CSE grad who turns real problems into simple software.
      </span>
      <span
        className="flex flex-col rounded-[8px] border border-border bg-sunken"
        style={{ marginTop: t(14), padding: t(13) }}
      >
        <span className="flex items-center" style={{ gap: t(14) }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are unoptimized */}
          <img
            src="/images/suraj-avatar.webp"
            alt=""
            width={72}
            height={72}
            loading="lazy"
            decoding="async"
            className="shrink-0 rounded-full border-2 border-border object-cover"
            style={{ width: t(72), height: t(72) }}
          />
          <span className="flex flex-col" style={{ gap: t(4) }}>
            <span className="font-medium text-text" style={{ fontSize: t(19), lineHeight: 1.2 }}>
              Suraj Singh
            </span>
            <span className="font-mono text-muted" style={{ fontSize: t(11), lineHeight: 1.4 }}>
              Bangalore · from Bihar
            </span>
          </span>
        </span>
        <span
          className="inline-flex items-center self-start rounded-full border border-accent-line bg-accent-soft font-mono text-accent"
          style={{ marginTop: t(15), gap: t(8), padding: `${t(7)} ${t(12)}`, fontSize: t(13), lineHeight: 1.4 }}
        >
          <span className="shrink-0 rounded-full bg-accent" style={{ width: t(6), height: t(6) }} />
          status: open to work
        </span>
        <span className="font-mono text-muted" style={{ marginTop: t(15), fontSize: t(11), lineHeight: 1.4 }}>
          off the keyboard: chess · cricket · badminton · boxing · long rides
        </span>
      </span>
      <span className="flex font-mono text-text" style={{ marginTop: t(14), gap: t(8), fontSize: t(11), lineHeight: 1.4 }}>
        {["B.Tech CSE · LPU", "open to work"].map((c) => (
          <span key={c} className="rounded-full border border-border" style={{ padding: `${t(5)} ${t(10)}` }}>
            {c}
          </span>
        ))}
      </span>
      <span className="mt-auto font-mono text-accent" style={{ fontSize: t(12), lineHeight: 1.4 }}>
        More about me →
      </span>
    </span>
  );
}
