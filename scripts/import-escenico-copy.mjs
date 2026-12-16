#!/usr/bin/env node
/**
 * One-off import of the /escenico section copy (scenicCopy document).
 *
 * The text is the copy already approved in app/_lib/scenic/portfolio.ts.
 * Run: node scripts/import-escenico-copy.mjs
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

const document = {
  _id: "scenicCopy",
  _type: "scenicCopy",
  title: "Escénico · textos",
  isPublished: true,
  // Section headings stay empty on import so the approved markup (with its
  // italic emphasis) keeps showing until the artist writes her own heading.
  worksEyebrow: "01 / OBRAS SELECCIONADAS",
  worksNote: "El movimiento también se construye con la mirada.",
  worksIntro: "Vestuario, máscaras y atmósferas que dialogan con quienes habitan el escenario.",
  internationalEyebrow: "03 / ESCENARIOS & ENCUENTROS",
  internationalNoteBefore: "Chile",
  internationalNoteAfter: "Colombia",
  internationalIntro: "Danza afro, creación colectiva y encuentros que amplían la experiencia del cuerpo.",
  trajectoryEyebrow: "04 / FORMACIÓN & RECORRIDO",
  trajectoryIntro: "Artes visuales, danza y gestión cultural. Un recorrido construido entre disciplinas y territorios.",
  trajectoryExpandLabel: "Ver formación y trayectoria completa",
  contactEyebrow: "05 / CONTACTO",
  contactIntro: "Para proyectos escénicos, colaboraciones y nuevas conversaciones.",
};

const dir = mkdtempSync(path.join(tmpdir(), "sanity-scenic-copy-"));
const file = path.join(dir, "scenic-copy.ndjson");
writeFileSync(file, JSON.stringify(document) + "\n");

console.log(`Importing the scenic section copy from ${file} into ${PROJECT_ID}/${DATASET}`);

execFileSync(
  "npx",
  ["--yes", SANITY_CLI, "dataset", "import", "-p", PROJECT_ID, "-d", DATASET, "--replace", file],
  { cwd: root, stdio: "inherit", input: "y\n" },
);

console.log("Scenic copy import finished.");
