#!/usr/bin/env node
/**
 * One-off import of the approved tattoo portfolio and its three designs.
 *
 * Writes an NDJSON file whose images use `_sanityAsset` file references and
 * runs `sanity dataset import`, which uploads the WebP files to cdn.sanity.io
 * using the logged-in Sanity CLI user. No tokens are read or printed.
 *
 * Run: node scripts/import-tatuajes.mjs
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const PROJECT_ID = "q99vq6fn";
const DATASET = "production";
const SANITY_CLI = "sanity@6.28.2";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const TATTOOS = [
  { n: 1, slug: "corazon-botanica", title: "Corazón & botánica", style: "Botánico", tags: ["Color", "Botánico"], alt: "Tatuaje de corazón y flores" },
  { n: 2, slug: "un-jardin-en-la-piel", title: "Un jardín en la piel", style: "Botánico", tags: ["Línea fina", "Botánico"], alt: "Tatuaje botánico sobre el hombro" },
  { n: 3, slug: "imaginario-marino", title: "Imaginario marino", style: "Figurativo", tags: ["Figurativo", "Línea"], alt: "Tatuaje de sirena" },
  { n: 4, slug: "un-vuelo-propio", title: "Un vuelo propio", style: "Fauna", tags: ["Fauna", "Línea"], alt: "Tatuaje de ave en vuelo" },
  { n: 5, slug: "botanica-de-linea-fina", title: "Botánica de línea fina", style: "Botánico", tags: ["Botánico", "Línea fina"], alt: "Tatuaje botánico de línea fina", design: { size: "Mediana", detail: "Pieza adaptable a tu tamaño y ubicación." } },
  { n: 6, slug: "flores-en-la-piel", title: "Flores en la piel", style: "Botánico", tags: ["Botánico", "Línea"], alt: "Tatuaje floral en las piernas" },
  { n: 7, slug: "ballena-y-olas", title: "Ballena y olas", style: "Fauna", tags: ["Fauna", "Línea"], alt: "Tatuaje de ballena y olas", design: { size: "Mediana", detail: "Diseño único para reservar." } },
  { n: 8, slug: "imaginario-con-felino", title: "Imaginario con felino", style: "Figurativo", tags: ["Figurativo", "Blackwork"], alt: "Tatuaje figurativo con felino", design: { size: "Grande", detail: "Consulta por una variación personalizada.", availability: "Reservado" } },
];

const documents = [];
for (const item of TATTOOS) {
  const code = String(item.n).padStart(2, "0");
  const file = path.join(root, "public", "design", "tatuajes-redesign", `tattoo-${item.n}.webp`);
  if (!existsSync(file)) {
    console.error(`Missing image, skipping tattoo-${code}: ${file}`);
    continue;
  }

  documents.push({
    _id: `tattoo-${code}`,
    _type: "tattoo",
    title: item.title,
    slug: { _type: "slug", current: item.slug },
    style: item.style,
    tags: item.tags,
    isFeatured: false,
    isDesign: Boolean(item.design),
    availability: item.design?.availability ?? "Disponible",
    ...(item.design ? { size: item.design.size, description: item.design.detail } : {}),
    sortOrder: item.n,
    isPublished: true,
    image: {
      _type: "image",
      alt: item.alt,
      _sanityAsset: `image@${pathToFileURL(file).href}`,
    },
  });
}

const dir = mkdtempSync(path.join(tmpdir(), "sanity-tattoos-"));
const file = path.join(dir, "tattoos.ndjson");
writeFileSync(file, documents.map((document) => JSON.stringify(document)).join("\n") + "\n");

console.log(`Importing ${documents.length} tattoos from ${file} into ${PROJECT_ID}/${DATASET}`);

execFileSync(
  "npx",
  ["--yes", SANITY_CLI, "dataset", "import", "-p", PROJECT_ID, "-d", DATASET, "--replace", file],
  { cwd: root, stdio: "inherit", input: "y\n" },
);

console.log("Tattoo import finished.");
