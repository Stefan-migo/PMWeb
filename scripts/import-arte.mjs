#!/usr/bin/env node
/**
 * One-off import of the 15 approved artworks into Sanity.
 *
 * Writes an NDJSON file whose images use `_sanityAsset` file references and
 * runs `sanity dataset import`, which uploads the WebP files to cdn.sanity.io
 * using the logged-in Sanity CLI user. No tokens are read or printed.
 *
 * Run: node scripts/import-arte.mjs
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

const WORKS = [
  [1, "Cuerpo y naturaleza", "Ilustración de dos figuras violetas junto al agua bajo un gran sol naranja"],
  [2, "Fauna", "Jaguar fucsia y turquesa con manchas rojas, entre hojas verdes"],
  [3, "Fauna", "Gallina multicolor con el texto Estamos bien"],
  [4, "Cuerpo y naturaleza", "Figura verde danzando entre hojas y lluvia"],
  [5, "Cuerpo y naturaleza", "Figura azul con cabello violeta sosteniendo un fruto de cacao"],
  [6, "Fauna", "Ave de pico largo con plumas azules, amarillas y turquesas"],
  [7, "Cuerpo y naturaleza", "Figura violeta sentada entre estrellas, con motivos vegetales sobre la piel"],
  [8, "Cuerpo y naturaleza", "Figura azul de cabello abundante con bambú al fondo"],
  [9, "Fauna", "Gallo de colores vivos sobre un fondo cálido texturado"],
  [10, "Cuerpo y naturaleza", "Figura de tonos suaves entre hojas con los brazos elevados"],
  [11, "Símbolos", "Representación de Ganesha en tonos azules y dorados sobre fondo violeta"],
  [12, "Cuerpo y naturaleza", "Figura naranja con serpientes y estrellas sobre fondo rojo"],
  [13, "Cuerpo y naturaleza", "Figura violeta con hongos y cabello naranja sobre fondo verde"],
  [14, "Cuerpo y naturaleza", "Figura negra en una postura invertida sobre fondo rojo"],
  [15, "Cuerpo y naturaleza", "Figura negra en movimiento con cabello violeta dentro de un círculo"],
];

const documents = [];
for (const [order, category, alt] of WORKS) {
  const code = String(order).padStart(2, "0");
  const file = path.join(root, "public", "design", "arte", `obra-${code}.webp`);
  if (!existsSync(file)) {
    console.error(`Missing image, skipping obra-${code}: ${file}`);
    continue;
  }

  documents.push({
    _id: `artwork-${code}`,
    _type: "artwork",
    title: "Sin título",
    slug: { _type: "slug", current: `sin-titulo-${code}` },
    category,
    isFeatured: false,
    sortOrder: order,
    isPublished: true,
    image: {
      _type: "image",
      alt,
      _sanityAsset: `image@${pathToFileURL(file).href}`,
    },
  });
}

const dir = mkdtempSync(path.join(tmpdir(), "sanity-artworks-"));
const file = path.join(dir, "artworks.ndjson");
writeFileSync(file, documents.map((document) => JSON.stringify(document)).join("\n") + "\n");

console.log(`Importing ${documents.length} artworks from ${file} into ${PROJECT_ID}/${DATASET}`);

execFileSync(
  "npx",
  ["--yes", SANITY_CLI, "dataset", "import", "-p", PROJECT_ID, "-d", DATASET, "--replace", file],
  { cwd: root, stdio: "inherit", input: "y\n" },
);

console.log("Artwork import finished.");
