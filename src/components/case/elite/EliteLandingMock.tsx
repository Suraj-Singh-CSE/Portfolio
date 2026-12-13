import type { CSSProperties } from "react";

/*
 * Hero media for the Elite Cloak Room case study: a picture of the original
 * Elite Cloak Room landing page (from its Figma design), built in HTML/CSS.
 *
 * The whole frame is laid out on a fixed 1328 × 671 design grid. Every size is
 * written as N design pixels × --u, where --u = container width / 1328, so the
 * picture scales as one piece: 1:1 at 1440 wide, a faithful miniature on phones,
 * and it can never overflow its column.
 *
 * The landing page is a different product, so it keeps its own brand colours
 * (coral + navy on a light page) in both portfolio themes. The surrounding
 * frame and caption use the portfolio tokens.
 */

const W = 1328;
const H = 671;

/** N design pixels, scaled to the current width. */
const u = (n: number) => `calc(var(--u) * ${n})`;

const brand = {
  coral: "#f0624d",
  navy: "#2b2d5c",
  ink: "#1b1c3a",
  body: "#6b6e8a",
  chrome: "#f1f1f6",
  page: "#ffffff",
  blush: "#fdedea",
  blushInk: "#c06a5e",
  amber: "#f5b843",
  green: "#4cc38a",
};

/** Absolutely placed box at design coordinates (relative to its parent). */
const at = (x: number, y: number, w?: number, h?: number): CSSProperties => ({
  position: "absolute",
  left: u(x),
  top: u(y),
  ...(w !== undefined ? { width: u(w) } : {}),
  ...(h !== undefined ? { height: u(h) } : {}),
});

const mono = (size: number, color: string): CSSProperties => ({
  fontFamily: "var(--font-mono)",
  fontSize: u(size),
  lineHeight: 1.4,
  color,
  whiteSpace: "pre",
});

export function EliteLandingMock({ description }: { description: string }) {
  return (
    <div className="@container w-full">
      <div
        role="img"
        aria-label={description}
        className="relative w-full overflow-hidden border border-border bg-sunken"
        style={{ "--u": `calc(100cqw / ${W})`, aspectRatio: `${W} / ${H}`, borderRadius: u(16) } as CSSProperties}
      >
        <div aria-hidden="true">
          {/* Browser window */}
          <div
            style={{ ...at(80, 60, 1168, 560), background: brand.page, borderRadius: u(12), overflow: "hidden" }}
          >
            {/* Chrome bar with three dots */}
            <div style={{ ...at(0, 0, 1168, 36), background: brand.chrome }}>
              {[brand.coral, brand.amber, brand.green].map((color, i) => (
                <span
                  key={color}
                  style={{ ...at(16 + i * 16, 13, 10, 10), borderRadius: "50%", background: color }}
                />
              ))}
            </div>

            {/* Nav */}
            <span
              style={{
                ...at(40, 60),
                fontSize: u(20),
                lineHeight: 1.25,
                fontWeight: 500,
                letterSpacing: "-0.01em",
                color: brand.coral,
                whiteSpace: "nowrap",
              }}
            >
              Elite Cloak Room
            </span>
            <span style={{ ...at(560, 66), ...mono(11, brand.navy) }}>
              {"Home    Services    Support    About Us    Login"}
            </span>
            <span
              style={{
                ...at(1010, 56, 112, 33),
                ...mono(11, "#ffffff"),
                background: brand.navy,
                borderRadius: u(6),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              Call Request
            </span>

            {/* Hero copy */}
            <p
              style={{
                ...at(80, 190, 560),
                margin: 0,
                fontSize: u(44),
                lineHeight: 1.08,
                fontWeight: 500,
                letterSpacing: "-0.02em",
                color: brand.ink,
              }}
            >
              Quick &amp; Reliable
              <br />
              <span style={{ color: brand.coral }}>Cloak Room</span> Solution.
            </p>
            <p style={{ ...at(80, 318, 460), margin: 0, fontSize: u(15), lineHeight: 1.5, color: brand.body }}>
              Store your bags with us and explore with ease — we pick up, store, pack and drop off.
            </p>
            <span
              style={{
                ...at(80, 390, 130, 42),
                ...mono(13, "#ffffff"),
                background: brand.navy,
                borderRadius: u(8),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              Book a slot
            </span>

            {/* Illustration slot */}
            <span
              style={{
                ...at(700, 110, 380, 380),
                ...mono(11, brand.blushInk),
                borderRadius: "50%",
                background: brand.blush,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              [ illustration from your Figma ]
            </span>
          </div>

          {/* Caption */}
          <span style={{ ...at(80, 632), ...mono(11, "var(--text-muted)") }}>
            screens from the original Figma design · coral + navy brand kept as-is
          </span>
        </div>
      </div>
    </div>
  );
}
