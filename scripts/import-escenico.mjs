#!/usr/bin/env node
/**
 * One-off import of the escénico page copy into Sanity (pageContent document).
 *
 * The document feeds the «Mi mirada» block of /escenico; the text is the copy
 * already approved in app/_lib/scenic/portfolio.ts. The image travels as an
 * `_sanityAsset` file reference and is uploaded to cdn.sanity.io by the CLI.
 *
 * Run: node scripts/import-escenico.mjs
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

const paragraphs = [
  "Soy Macarena Almeida, Pájaro Maca. Artista visual, bailarina y directora de arte.",
  "Mi práctica cruza el dibujo, la pintura, la instalación y el movimiento. Desde Villarrica, diseño vestuario, máscaras y atmósferas para obras que interpreto y acompaño desde la dirección de arte, en Chile y Colombia.",
  "Más de una década de danza y yoga atraviesa mi manera de crear: comprender el cuerpo en el espacio para que la materia también sea intérprete.",
];

const body = paragraphs.map((text, index) => ({
  _type: "block",
  _key: `parrafo-${index + 1}`,
  style: "normal",
  children: [{ _type: "span", _key: `span-${index + 1}`, text, marks: [] }],
  markDefs: [],
}));

const imageFile = path.join(root, "public", "escenico", "assets", "macarena.webp");
const section = {
  _key: "mirada",
  heading: "De las artes visuales al cuerpo en escena.",
  body,
};
if (existsSync(imageFile)) {
  section.image = {
    _type: "image",
    alt: "Silueta de una intérprete proyectada sobre una superficie iluminada en azul y naranja.",
    _sanityAsset: `image@${pathToFileURL(imageFile).href}`,
  };
} else {
  console.error(`Missing image, importing text only: ${imageFile}`);
}

const document = {
  _id: "pageContent-escenico",
  _type: "pageContent",
  title: "Escénico",
  route: "escenico",
  isPublished: true,
  sections: [section],
};

const dir = mkdtempSync(path.join(tmpdir(), "sanity-escenico-"));
const file = path.join(dir, "escenico.ndjson");
writeFileSync(file, JSON.stringify(document) + "\n");

console.log(`Importing the escénico page copy from ${file} into ${PROJECT_ID}/${DATASET}`);

execFileSync(
  "npx",
  ["--yes", SANITY_CLI, "dataset", "import", "-p", PROJECT_ID, "-d", DATASET, "--replace", file],
  { cwd: root, stdio: "inherit", input: "y\n" },
);

console.log("Escénico import finished.");
