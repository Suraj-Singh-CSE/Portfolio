# Suraj Singh — Portfolio

My personal site: a software developer who turns real-world problems into simple solutions.

The design ("Pipeline") lives in Figma — me as the source node, my projects as transform nodes, and contact as the sink.

## Tech

- **Next.js** (App Router, TypeScript) — exported as a fully static site
- **Tailwind CSS v4** — colours and type come straight from the Figma tokens (`src/app/globals.css`)
- **Space Grotesk** + **JetBrains Mono** — self-hosted (SIL Open Font License)
- **Lucide** icons
- **Cloudflare Pages** — free hosting

Dark mode is the default; the sun/moon button switches to light and remembers the choice.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build    # static site written to /out
```

## Deploy (Cloudflare Pages)

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `out` |
| Environment variable | `NEXT_PUBLIC_SITE_URL` = the live address |
