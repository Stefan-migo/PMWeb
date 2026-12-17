<!--
gentle-ai:persona
-->
# PajaroMacaWeb

**Dual-identity portfolio** for a visual artist who is also a tattoo artist.

- **Fine art** — galleries, exhibitions, print shop
- **Tattoo** — portfolio, quote/booking, aftercare
- **Scenic** — work sheets and section copy

Spanish-first content. Hosted on Vercel. The artist edits texts, images and works in Sanity Studio (`/studio`); images are served from the Sanity CDN.

## Stack

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Sanity + Vercel

## Sanity CMS

- Project `q99vq6fn`, dataset `production` (public read via CDN; no read token needed for the site).
- Studio embedded at `/studio`, navigated by area then by page path. Tatuajes: Landing Page (`/tatuajes`), Portafolio (`/tatuajes/portafolio`: textos + piezas), Diseños disponibles (`/tatuajes/disenos-disponibles`: textos + diseños), Sobre mí (`/tatuajes/sobre-mi`), Guía de cuidados (`/tatuajes/cuidados`: textos + etapas), Cómo cotizar (`/tatuajes/cotizar`: textos + pasos). Escénico: Landing (`/escenico`), Ficha de obra (`/escenico/[slug]`: textos + fichas). Arte: Landing (`/arte`), Galería (`/arte/galeria`: textos + obras + textos del detalle), Mi mirada (`/arte/sobre-mi`), Trayectoria (`/arte/trayectoria`), Tienda (`/arte/tienda`). The retired `/admin` and `/admin/*` permanently redirect to `/studio`.
- Schemas live in `sanity/schemaTypes/`. Each page has its own copy/images document mapped to its route: Tatuajes (`tattooLanding`, `tattooPortfolioCopy`, `tattooDesignsCopy`, `tattooSobreMi`, `tattooCuidados`, `tattooCotizar`), Escénico (`scenicLanding`, `scenicSheetCopy`), Arte (`arteLanding`, `arteGalleryCopy`, `arteWorkDetailCopy`, `arteSobreMi`, `arteTienda`, plus the page copy fields on `trajectory`). Collections and guides live in `tattoo`, `scenicWork`, `artwork`, `aftercareGuide`, `quoteGuide`; `sanity/structure.ts` defines the studio desk as one folder per page path.
- Queries and loaders read from Sanity and fall back to the approved static copy when a document is absent (`sanity/queries/*.ts`, `app/_lib/**`, `app/_lib/queries/*.ts`).
- Copy documents carry a boolean `show<Field>` («Mostrar · …», default true) for every text field: off hides the text, on with a blank field falls back to the approved static copy (`app/_lib/content/copy-value.ts`).
- Environment (`.env.local` locally, Vercel in production): `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION` (`2025-02-19`) are public; `SANITY_REVALIDATE_SECRET` is server-only. Optional server-only: `SANITY_API_READ_TOKEN` (private datasets or draft preview) and `SANITY_API_WRITE_TOKEN` (one-off `scripts/import-*.mjs` migrations only).
- Revalidation webhook: Sanity → `https://<site>/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>` with the **Update** trigger. It expires the tag of the published document type.
- `scripts/import-*.mjs` are one-off migration scripts and need the `NEXT_PUBLIC_SANITY_*` env.

## Checks

- `npm run typecheck`
- `npm run test:unit` (Vitest, `__tests__/`)
- `npm run lint` (repo-wide lint trips over the local, gitignored `storybook-static/` artifact; lint by file when needed)
- `npm run build` (capture the real exit code; do not pipe to `tail` without `pipefail`)
- `npm run test:e2e` (Playwright, `e2e/`, needs a server on `http://localhost:3000` or `PLAYWRIGHT_BASE_URL`)

## Cortex Integration

This project uses the Cortex skill pack. The orchestrator loads `cortex-persona` automatically at session start. See `.opencode/skills/cortex-persona/SKILL.md` for detailed persona rules.

## SDD

This project uses Spec-Driven Development via Gentle AI. Use `/sdd-new` to start a new change, `/sdd-ff` to fast-forward through planning, and `/sdd-apply` to implement.
