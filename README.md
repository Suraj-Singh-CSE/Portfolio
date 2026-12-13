# Suraj Singh — Portfolio

My personal site: a software developer who turns real-world problems into simple solutions.

The design ("Pipeline") lives in Figma — me as the source node, my projects as transform nodes, and contact as the sink.

## Tech

- **Next.js** (App Router, TypeScript) — exported as a fully static site
- **Tailwind CSS v4** — colours and type come straight from the Figma tokens (`src/app/globals.css`)
- **Space Grotesk** + **JetBrains Mono** — self-hosted (SIL Open Font License)
- **Lucide** icons
- **Cloudflare Workers** (static assets) — free hosting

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

## Deploy (Cloudflare Workers)

Live at **https://portfolio.surajsingh2002india.workers.dev**. Every push to `main` builds and deploys automatically.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Config | `wrangler.jsonc` serves the `out` folder, with `404.html` for missing pages |
| Site address | set in `src/lib/site.ts` (or override with `NEXT_PUBLIC_SITE_URL`) |
