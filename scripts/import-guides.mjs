#!/usr/bin/env node
/**
 * One-off import of the structured guides into Sanity:
 * aftercare stages, quoting steps + FAQs and the art trajectory.
 *
 * The text is the copy already approved in CuidadosPage, CotizarPage and
 * app/_lib/arte/trajectory.ts. Run: node scripts/import-guides.mjs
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

const keyed = (prefix, items) => items.map((item, index) => ({ _key: `${prefix}-${index + 1}`, ...item }));

const aftercareGuide = {
  _id: "aftercareGuide",
  _type: "aftercareGuide",
  title: "Guía de cuidados",
  isPublished: true,
  stages: keyed("etapa", [
    {
      tab: "Primeras 24 h",
      title: "El primer cuidado",
      text: "Deja el vendaje el tiempo indicado en sesión. Luego lava suavemente con agua tibia y jabón sin perfume; seca con toques.",
    },
    {
      tab: "Días 2–5",
      title: "Con suavidad",
      text: "Aplica una capa muy fina de crema recomendada. Puede aparecer sensibilidad, picazón o una leve descamación.",
    },
    {
      tab: "Semana 2",
      title: "Dale su tiempo",
      text: "Continúa lavando e hidratando sin rascar ni arrancar costras. La piel puede verse opaca mientras se renueva.",
    },
    {
      tab: "Semanas 3–4",
      title: "Sigue cuidándolo",
      text: "La superficie suele estar cicatrizada. Retoma gradualmente tus actividades y protege el tatuaje del sol.",
    },
  ]),
  avoid: ["Sol directo", "Piscina o jacuzzi", "Fricción y rascado", "Ropa ajustada"],
};

const quoteGuide = {
  _id: "quoteGuide",
  _type: "quoteGuide",
  title: "Cómo cotizar",
  isPublished: true,
  steps: keyed("paso", [
    { title: "Me escribes tu idea", text: "Cuéntame qué quieres tatuarte, dónde y qué tamaño imaginas." },
    { title: "Boceto y presupuesto", text: "Revisamos la propuesta, los detalles y el valor de tu proyecto." },
    { title: "Agendamos la sesión", text: "Cuando aprobamos la idea, coordinamos fecha y duración." },
    { title: "Te acompaño después", text: "Después de tatuarte recibes indicaciones para una buena cicatrización." },
  ]),
  faqs: keyed("faq", [
    {
      question: "¿Cómo se calcula el precio?",
      answer: "Considero el tamaño, el nivel de detalle y la zona del cuerpo. Con esos datos puedo darte una orientación más precisa.",
    },
    {
      question: "¿Se requiere abono o reserva?",
      answer: "Sí. Para confirmar una fecha se solicita un abono, cuyo detalle te informo al momento de agendar.",
    },
    {
      question: "¿Con cuánta anticipación debo reservar?",
      answer: "Lo ideal es escribir con varias semanas de anticipación. La disponibilidad cambia según la temporada y la duración de cada proyecto.",
    },
  ]),
};

const trajectory = {
  _id: "trajectory",
  _type: "trajectory",
  title: "Trayectoria",
  isPublished: true,
  currentShows: keyed("actual", [
    { title: "Conexiones Contemporáneas", venue: "Galería Fundación, Santiago", year: "2026", date: "Marzo — Junio 2026" },
  ]),
  pastShows: keyed("muestra", [
    { title: "Formas del Silencio", venue: "Centro Cultural La Moneda, Santiago", year: "2025" },
    { title: "Nuevas Narrativas", venue: "Galería Animal, Santiago", year: "2025" },
    { title: "Arte Joven Chileno", venue: "Museo de Arte Contemporáneo, Santiago", year: "2024" },
    { title: "Resonancias", venue: "Centro Cultural, Valparaíso", year: "2023" },
    { title: "Primera Muestra Individual", venue: "Galería Municipal, Providencia", year: "2022" },
  ]),
  education: keyed("formacion", [
    { title: "Licenciatura en Artes Visuales", meta: "2015 - 2019 · Universidad de Chile" },
  ]),
  awards: keyed("reconocimiento", [
    { title: "Premio Artes Visuales", meta: "2024 · Institución" },
  ]),
};

const documents = [aftercareGuide, quoteGuide, trajectory];
const dir = mkdtempSync(path.join(tmpdir(), "sanity-guides-"));
const file = path.join(dir, "guides.ndjson");
writeFileSync(file, documents.map((document) => JSON.stringify(document)).join("\n") + "\n");

console.log(`Importing ${documents.length} guide documents from ${file} into ${PROJECT_ID}/${DATASET}`);

execFileSync(
  "npx",
  ["--yes", SANITY_CLI, "dataset", "import", "-p", PROJECT_ID, "-d", DATASET, "--replace", file],
  { cwd: root, stdio: "inherit", input: "y\n" },
);

console.log("Guide import finished.");
