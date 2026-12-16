#!/usr/bin/env node
/**
 * One-off import of the six scenic work sheets into Sanity (scenicWork docs).
 *
 * Text comes from the approved app/_lib/scenic/content.ts and no image is
 * attached, so the optional CMS media gallery stays untouched until the artist
 * uploads media herself. Run: node scripts/import-escenico-works.mjs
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

const WORKS = [
  {
    slug: "tension-superficial",
    title: "Tensión Superficial",
    kind: "obra",
    yearLabel: "2025-2026",
    entity: "Compañía de Danza Contemporánea Liquén",
    credits: [
      { role: "Dirección artística y coreografía", person: "Kattya Soto" },
      { role: "Realizador audiovisual", person: "José Manuel Contreras" },
      { role: "Fotografía", person: "Cristobal Saavedra" },
    ],
    macarenaRoles: ["Dirección de arte", "Creadora intérprete"],
    duration: "42 minutos",
    premiered: false,
    summary:
      "El punto de partida es la imagen de una superficie acuosa, frágil y cambiante. Tensión Superficial surge desde la idea del devenir: nada permanece fijo y toda forma existe en tránsito. Los cuerpos oscilan entre caída y contención, control y desborde, dialogando con la luz, las sombras, los objetos y la imagen audiovisual.\n\nToda forma que intenta fijarse pierde la posibilidad de devenir otra. La obra se instala en un estado de incertidumbre, donde permanecer en movimiento implica también sostener la posibilidad del cambio. ¿Qué somos cuando ya no podemos aferrarnos a ninguna forma?",
    artDirectionNote:
      "El diseño visual explora el agua como principio filosófico del cambio continuo. La gran tela de visillo funciona como membrana, útero y piel colectiva que deforma, fragmenta y multiplica las siluetas en escena.",
    cast: ["Macarena Almeida", "Cindy Anabalón", "Nathalie Donoso", "Sebastián Harambour", "Armin Krause", "Marcela Martínez", "Cristóbal Muñoz", "Daniel Opazo", "Nicole Ritz", "Carolina Rodríguez", "Scarlett Rodríguez", "Javier Saavedra", "Catalina Sanz", "Alyeth Valdebenito", "Javiera Yávar", "Carolina Zambrano"],
  },
  {
    slug: "tres-practicas-para-habitar",
    title: "Tres prácticas para habitar",
    kind: "obra",
    yearLabel: "2022",
    entity: null,
    credits: [{ role: "Dirección", person: "Carmen Paz" }],
    macarenaRoles: ["Diseño de vestuario y máscaras", "Intérprete"],
    duration: null,
    premiered: false,
    summary: null,
    artDirectionNote:
      "El diseño escénico persigue una atmósfera ritual —versátil en sus registros, profunda en su intención— capaz de trasladar al espectador a un espacio de rito compartido. El vestuario rojo, en contraste radical con el vacío del fondo negro, opera como umbral entre lo cotidiano y lo ceremonial; sus líneas dialogan con elementos orgánicos del entorno, como las cañas de bambú, que acentúan los ejes verticales de los cuerpos y evocan varas o bastones propios de una ceremonia. La luz de foco cenital esculpe cada movimiento, aislando a las intérpretes en su propio círculo de intimidad, mientras la oscuridad que las envuelve amplifica esa sensación de encuentro a la vez íntimo y colectivo. El resultado no ilustra un rito: lo construye para quien observa.",
    cast: [],
  },
  {
    slug: "el-final-de-mi-carrera",
    title: "El final de mi carrera",
    kind: "obra",
    yearLabel: "2026",
    entity: "SISMO Colectivo de Danza",
    credits: [{ role: "Dirección artística y coreografía", person: "Isidora Aguirre" }],
    macarenaRoles: ["Dirección de arte"],
    duration: null,
    premiered: true,
    summary:
      "¿Cómo es dar fin a lo que ya no nos representa?\n\n«El final de mi carrera» busca ser un rito de pasaje entre lo que se quiere dejar atrás —exigencia, competencia, individualismo— y lo nuevo que busca emerger: disfrute, encuentro colectivo, simpleza.\n\nA través de lo absurdo, la obra deconstruye la destreza como objetivo a lograr y retoma el disfrute como forma de agradecer estar vivo.",
    artDirectionNote: null,
    cast: [],
  },
  {
    slug: "atlas",
    title: "Atlas",
    kind: "obra",
    yearLabel: "2025-2026",
    entity: "Plataforma Azul",
    credits: [],
    macarenaRoles: ["Dirección de arte"],
    duration: null,
    premiered: false,
    summary: null,
    artDirectionNote: null,
    cast: [],
  },
  {
    slug: "kema",
    title: "Kema",
    kind: "videoclip",
    yearLabel: "2021",
    entity: "Paz Quintana",
    credits: [{ role: "Artista", person: "Paz Quintana" }],
    macarenaRoles: ["Dirección de arte"],
    duration: null,
    premiered: false,
    summary: null,
    artDirectionNote: null,
    cast: [],
  },
  {
    slug: "la-taller",
    title: "La Taller",
    kind: "espacio",
    yearLabel: "2021",
    entity: null,
    place: "Villarrica",
    credits: [],
    macarenaRoles: ["Crea y dirige el espacio"],
    duration: null,
    premiered: false,
    summary: "Espacio de arte, creación y tatuaje.",
    artDirectionNote: null,
    cast: [],
  },
];

const documents = WORKS.map((work, index) => ({
  _id: `scenicWork-${work.slug}`,
  _type: "scenicWork",
  title: work.title,
  slug: { _type: "slug", current: work.slug },
  kind: work.kind,
  yearLabel: work.yearLabel,
  entity: work.entity ?? undefined,
  place: work.place ?? undefined,
  description: work.summary ?? undefined,
  artDirectionNote: work.artDirectionNote ?? undefined,
  duration: work.duration ?? undefined,
  premiered: work.premiered,
  credits: keyed("credito", work.credits),
  macarenaRoles: work.macarenaRoles,
  cast: work.cast,
  sortOrder: index,
  isPublished: true,
}));

const dir = mkdtempSync(path.join(tmpdir(), "sanity-escenico-works-"));
const file = path.join(dir, "escenico-works.ndjson");
writeFileSync(file, documents.map((document) => JSON.stringify(document)).join("\n") + "\n");

console.log(`Importing ${documents.length} scenic work sheets from ${file} into ${PROJECT_ID}/${DATASET}`);

execFileSync(
  "npx",
  ["--yes", SANITY_CLI, "dataset", "import", "-p", PROJECT_ID, "-d", DATASET, "--replace", file],
  { cwd: root, stdio: "inherit", input: "y\n" },
);

console.log("Scenic work sheets import finished.");
