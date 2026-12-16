#!/usr/bin/env node
/**
 * One-off import of the approved copy of the two "sobre mí" pages.
 *
 * Each page is a pageContent document keyed by route; paragraphs live in
 * portable text blocks. Run: node scripts/import-paginas.mjs
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PROJECT_ID = "q99vq6fn";
const DATASET = "production";
const SANITY_CLI = "sanity@6.28.2";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const blocks = (paragraphs, prefix) =>
  paragraphs.map((text, index) => ({
    _type: "block",
    _key: `${prefix}-p${index + 1}`,
    style: "normal",
    children: [{ _type: "span", _key: `${prefix}-s${index + 1}`, text, marks: [] }],
    markDefs: [],
  }));

const documents = [
  {
    _id: "pageContent-arte-sobre-mi",
    _type: "pageContent",
    title: "Arte · Mi mirada",
    route: "arte/sobre-mi",
    isPublished: true,
    sections: [
      {
        _key: "statement",
        heading: "Artist statement",
        body: blocks(
          [
            "Soy artista visual con una trayectoria dedicada a la exploración de formas y colores que conectan lo contemporáneo con lo tradicional.",
            "Mi trabajo ha sido exhibido en galerías y espacios culturales de Chile y Latinoamérica, buscando siempre crear piezas que generen reflexión y conexión con el espectador.",
          ],
          "arte",
        ),
      },
    ],
  },
  {
    _id: "pageContent-tatuajes-sobre-mi",
    _type: "pageContent",
    title: "Tatuajes · Sobre mí",
    route: "tatuajes/sobre-mi",
    isPublished: true,
    sections: [
      {
        _key: "historia",
        heading: "",
        body: blocks(
          [
            "Soy tatuadora y artista visual.",
            "Mi pasión por el arte me llevó a especializarme en diseños personalizados que cuentan historias únicas en la piel de cada persona.",
            "Cada tatuaje es una colaboración entre tú y yo. Me gusta conocer la historia detrás de cada diseño antes de empezar a tatuar.",
          ],
          "tattoo",
        ),
      },
    ],
  },
];

const dir = mkdtempSync(path.join(tmpdir(), "sanity-paginas-"));
const file = path.join(dir, "paginas.ndjson");
writeFileSync(file, documents.map((document) => JSON.stringify(document)).join("\n") + "\n");

console.log(`Importing ${documents.length} pageContent documents from ${file} into ${PROJECT_ID}/${DATASET}`);

execFileSync(
  "npx",
  ["--yes", SANITY_CLI, "dataset", "import", "-p", PROJECT_ID, "-d", DATASET, "--replace", file],
  { cwd: root, stdio: "inherit", input: "y\n" },
);

console.log("Page copy import finished.");
