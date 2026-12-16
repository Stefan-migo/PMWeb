# Sanity CMS para pajaro-maca-web

Migra el CMS del admin propio (Supabase + Cloudflare R2) a Sanity Studio: la artista edita textos, imágenes y obras de las tres áreas (arte, tatuajes, escénico) desde `/studio`, con las imágenes en Sanity CDN.

## Specs

- **S1** — Pedido original, literal: «ME gustaria trabajar en el CMS. para eso vamos a utilizar sanity. de forma que la misma artista pueda modificar textos, agregar imagenes u obras.» Y: «necesito un overview antes de ejecutar cualquier modificacion en el codigo.»
- **S2** — Decisiones de alcance, literales: «Las tres áreas (arte, tatuajes, escénico)»; «Reemplazarlo por Sanity Studio»; «Sanity CDN (asset pipeline de Sanity)».
- **S3** — Proyecto Sanity, literal: «ok perfecto ya cree el proyecto real en sanity y puedo sacar los valores de ProjectId, dataset, etc.» Verificado por CLI: proyecto `q99vq6fn` (`pajaro-maca-web`), dataset `production`, lectura anónima por `apicdn` → 200.
- **S4** — Credenciales, literal: «donde deberia poner las credenciales en el .env. local?» Viven en `.env.local` (raíz, gitignoreado); `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION` son públicos; `SANITY_REVALIDATE_SECRET` y `SANITY_API_WRITE_TOKEN` son server-only.
- **S5** — Conservar: `DESIGN.md` (tokens visuales intactos), contenido en español, y las reglas editoriales de escénico de `odd/tasks/escenico-page.md` (no inventar formación, premios ni créditos).

## Tasks

- [x] T1 — Fundación Sanity: dependencias fijadas (`sanity`, `next-sanity`, `@sanity/client`, `@sanity/image-url`, `styled-components`), `sanity/` (env, client, schemas `artwork`/`tattoo`/`scenicWork`), Studio embebido en `/studio`, `cdn.sanity.io` en `images.remotePatterns` y en el CSP, env de Sanity en CI. (S1, S2, S3, S4) · commit T1
- [ ] T2 — Contenido de las tres áreas desde Sanity: GROQ queries tipadas, reemplazo de las queries Supabase y del contenido estático que la artista no puede editar, revalidación por webhook. (S1, S2, S5)
- [ ] T3 — Retiro del admin propio: `/admin` → `/studio`, borrar CRUD Supabase, flujo de subida R2, cliente Supabase y e2e `cms-*`. (S2)
- [ ] T4 — Tests, documentación y cierre: reescribir unit tests que fijan literales del contenido estático, `AGENTS.md`/handoff, env de Vercel y verificación final. (S1, S5)

## Log

- L1 — Pedido original, literal: «hey chat quiero retomar el trabajo con el proyecto pajaro maca web. que ya esta deployado en vercel. \n\nME gustaria trabajar en el CMS. para eso vamos a utilizar sanity. de forma que la misma artista pueda modificar textos, agregar imagenes u obras. puedes investigar en que estado esta el proyecto? necesito un overview antes de ejecutar cualquier modificacion en el codigo. el proyecto esta dentro de este directorio /run/media/stefan/Nuevo vol/Proyectos/pajaroMacaWeb/pajaro-maca-web»
- L2 — Overview entregado sin tocar código; decisiones del usuario en el cuestionario: alcance «Las tres áreas (arte, tatuajes, escénico)», admin actual «Reemplazarlo por Sanity Studio», imágenes «Sanity CDN (asset pipeline de Sanity)».
- L3 — Estado verificado del repo: `main` limpia en `1856bd5`, 15 commits por delante del `HANDOFF.md` (2026-10-27). RDD encendido (global: on).
- L4 — Proyecto Sanity verificado con `sanity@7.0.0` CLI: `q99vq6fn` / `production`; CORS con credenciales agregado para `http://localhost:3000` y `https://pajaro-maca-web.vercel.app`; dataset público (lectura anónima 200), así que el sitio no necesita token de lectura.
- L5 — `SANITY_REVALIDATE_SECRET` generado con `openssl rand -hex 32` y entregado al usuario; pendiente cargarlo también en el webhook de Sanity y en Vercel.
- L6 — Rama de la feature creada: `feat/sanity-cms` desde `main` (`1856bd5`). El usuario confirmó («listo») que las credenciales están en `.env.local`; Vercel todavía sin variables de Sanity.
- L7 — T1 implementado inline (sin trigger de writer). Versiones: `sanity@6.28.2` (no 7.x: exige react ≥19.3.1 y el proyecto está en 19.2.4), `next-sanity@13.5.2`, `@sanity/client@8.18.0`, `@sanity/image-url@2.2.0`, `styled-components@6.7.0`. Archivos: `sanity/env.ts`, `sanity/client.ts`, `sanity/schemaTypes/{artwork,tattoo,scenicWork,index}.ts`, `sanity.config.ts`, `app/studio/[[...tool]]/page.tsx`, `next.config.ts` (remotePatterns + CSP con `https://cdn.sanity.io` en `img-src` y `https://*.sanity.io`/`wss://*.sanity.io` en `connect-src`), `.github/workflows/ci.yml` (env pública de Sanity en los 5 pasos).
- L8 — RED→GREEN con tres tests nuevos: `__tests__/sanity-env.test.ts`, `__tests__/sanity-schemas.test.ts`, `__tests__/sanity-config.test.ts` (14 tests). Evidencia: `npm run test:unit` 31 archivos / 168 tests; `tsc --noEmit` exit 0; `eslint` sobre los archivos nuevos exit 0; `npm run build` exit 0 con `/studio/[[...tool]]` en la tabla de rutas.
- L9 — Defecto encontrado y corregido: Turbopack fallaba el build al importar `sanity` desde el Server Component de `/studio` (`swr` sin export default en el grafo RSC). Se resolvió marcando `sanity.config.ts` como `"use client"`. El primer build parecía exitoso porque el `| tail` ocultaba el exit code de `next build`; ahora se captura el exit real.
- L10 — Verificación funcional con `next start` + navegador: `GET /studio` 200 y renderiza la pantalla de login de Sanity («Choose login provider») con el proyecto PajaroMaca; `GET /` 200; `GET /admin` 307 → `/admin/login?error=unauthorized` (el gate de Supabase sigue acotado a `/admin`). La ruta `/studio` lleva `noindex`.
- L11 — Ruido local no relacionado: `npm run lint` sobre todo el repo reporta errores dentro de `storybook-static/` (artefacto local ignorado por git, no presente en CI).
