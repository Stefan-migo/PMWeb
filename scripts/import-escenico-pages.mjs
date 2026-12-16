#!/usr/bin/env node
/**
 * One-off import of the editable Escénico pages:
 *  - scenicLanding: hero images, section copy, photos, stages, timeline and contact
 *  - scenicSheetCopy: shared labels of /escenico/[slug]
 *
 * Uploads the approved static photos to cdn.sanity.io using the logged-in
 * Sanity CLI user. No tokens are read or printed.
 *
 * Run: node scripts/import-escenico-pages.mjs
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
const asset = (file, alt) => {
  const abs = path.join(root, "public", "escenico", "assets", file);
  if (!existsSync(abs)) throw new Error(`Missing image: ${abs}`);
  return {
    _type: "image",
    _sanityAsset: `image@${pathToFileURL(abs).href}`,
    ...(alt ? { alt } : {}),
  };
};
const block = (key, text) => ({
  _key: key,
  _type: "block",
  children: [{ _key: `${key}-span`, _type: "span", marks: [], text }],
  markDefs: [],
  style: "normal",
});

const hero = [
  ["escena-hero-01.webp", "Tensión Superficial", "Intérpretes con vestuario blanco en un encuentro de cuerpos y gestos bajo una luz cenital."],
  ["escena-hero-02.webp", "Archivo escénico", "Intérpretes en escena con sudaderas amarillas, pantalones cortos claros y gestos abiertos."],
  ["escena-hero-03.webp", "Tres prácticas para habitar", "Intérpretes con vestuario rojo y cañas de bambú sobre un escenario negro."],
  ["escena-hero-04.webp", "Archivo escénico", "Grupo de intérpretes sosteniendo máscaras blancas alrededor de una figura con vestuario amarillo."],
  ["escena-hero-05.webp", "Festival Corona", "Escenario nocturno del Festival Corona iluminado por un gran elemento radial con fuego."],
  ["escena-hero-06.webp", "Tensión Superficial", "Composición colectiva de intérpretes con vestuario blanco en Tensión Superficial."],
];

const landing = {
  _id: "scenicLanding",
  _type: "scenicLanding",
  title: "Escénico · landing",
  isPublished: true,
  heroImages: hero.map(([file, title, alt], index) => ({
    _key: `hero-${index + 1}`,
    ...asset(file, alt),
    title,
  })),
  heroAuthor: "MACARENA ALMEIDA",
  heroDiscipline: "ARTES ESCÉNICAS",
  heroExploreLabel: "EXPLORAR",
  worksEyebrow: "01 / OBRAS SELECCIONADAS",
  worksNote: "El movimiento también se construye con la mirada.",
  worksHeading: "La escena, un cuerpo vivo.",
  worksIntro: "Vestuario, máscaras y atmósferas que dialogan con quienes habitan el escenario.",
  worksOtherLabel: "OTROS CRUCES CREATIVOS",
  worksExploreLabel: "Explorar obra",
  aboutEyebrow: "02 / MI MIRADA",
  aboutHeading: "De las artes visuales al cuerpo en escena.",
  aboutBody: [
    block("about-p1", "Soy Macarena Almeida, Pájaro Maca. Artista visual, bailarina y directora de arte."),
    block(
      "about-p2",
      "Mi práctica cruza el dibujo, la pintura, la instalación y el movimiento. Desde Villarrica, diseño vestuario, máscaras y atmósferas para obras que interpreto y acompaño desde la dirección de arte, en Chile y Colombia.",
    ),
    block(
      "about-p3",
      "Más de una década de danza y yoga atraviesa mi manera de crear: comprender el cuerpo en el espacio para que la materia también sea intérprete.",
    ),
  ],
  aboutQuote:
    "«La escena deja de ilustrar un relato y empieza a construirlo junto a quienes la interpretan.»",
  aboutLinkLabel: "Conocer mi trayectoria",
  aboutImageCaption: "CUERPO · LUZ · MATERIALIDAD",
  aboutImage: asset("macarena.webp", "Silueta de una intérprete proyectada sobre una superficie iluminada en azul y naranja."),
  internationalEyebrow: "03 / ESCENARIOS & ENCUENTROS",
  internationalNoteBefore: "Chile",
  internationalNoteAfter: "Colombia",
  internationalHeading: "Un lenguaje que viaja.",
  internationalIntro: "Danza afro, creación colectiva y encuentros que amplían la experiencia del cuerpo.",
  internationalStages: [
    {
      _key: "stage-1",
      name: "Afro Malanga",
      detail: "Festival Corona · 2023–2024",
      place: "Cartagena, Santa Marta, Palomino y Medellín",
      role: "Intérprete",
      image: asset("festival-corona.webp", "Escenario del Festival Corona con un gran elemento radial iluminado por fuego."),
    },
    {
      _key: "stage-2",
      name: "Olas Sonoras",
      detail: "Danza-circo con fuego · 2023",
      place: "Colombia",
      image: asset("olas-sonoras.webp", "Presentación de danza-circo con fuego en Olas Sonoras."),
    },
  ],
  galleryHeading: "Instantes en escena",
  galleryIntro: "Un archivo de movimiento",
  galleryHint: "Selecciona una fotografía para verla completa.",
  galleryCounterLabel: "ARCHIVO ESCÉNICO",
  galleryImages: Array.from({ length: 8 }, (_, index) => ({
    _key: `gallery-${index + 1}`,
    ...asset(`en-escena-${index + 1}.webp`, `Presentaciones en escena — fotografía ${index + 1} del portafolio de Pájaro Maca.`),
  })),
  trajectoryEyebrow: "04 / FORMACIÓN & RECORRIDO",
  trajectoryHeading: "Una práctica en movimiento.",
  trajectoryIntro:
    "Artes visuales, danza y gestión cultural. Un recorrido construido entre disciplinas y territorios.",
  trajectoryExpandLabel: "Ver formación y trayectoria completa",
  trajectoryDownloadLabel: "Descargar portafolio",
  mainTimeline: [
    { _key: "main-1", period: "2025–26", title: "Dirección de arte en escena", detail: "Tensión Superficial · Atlas · El final de mi carrera." },
    { _key: "main-2", period: "2023–24", title: "Creación y encuentros en Colombia", detail: "Afro Malanga, Festival Corona. Diseño gráfico y difusión de Pies Descalzos, Palomino." },
    { _key: "main-3", period: "2022", title: "Danza contemporánea en Liquén", detail: "Intérprete y diseño de vestuario en Tres prácticas para habitar, de Carmen Paz." },
    { _key: "main-4", period: "2014", title: "Danza afro de Guinea", detail: "Formación con Tawel Camara en la Escuela Dakao Daka, Villarrica." },
  ],
  fullTimeline: [
    { _key: "full-1", period: "2025", title: "Encuentro en Villarrica", detail: "Organiza «57° Aniversario de Guinea» junto a Tawel Camara, Diarra Conde y Bangaly Syla, según el portafolio." },
    { _key: "full-2", period: "2024", title: "Gestión cultural", detail: "Gestión de gira de la agrupación folclórica Candela y Tambo." },
    { _key: "full-3", period: "2021", title: "Arte y espacios de creación", detail: "Dirección de arte del videoclip Kema, de Paz Quintana. Crea y dirige La Taller, espacio de arte, creación y tatuaje en Villarrica." },
    { _key: "full-4", period: "2010", title: "Licenciatura en Artes", detail: "Pontificia Universidad Católica de Chile. Distinción máxima." },
    { _key: "full-5", period: "2007–08", title: "Estudios en Artes Visuales", detail: "Universidade do Porto, Portugal." },
  ],
  contactEyebrow: "05 / CONTACTO",
  contactHeading: "Hagamos escena.",
  contactIntro: "Para proyectos escénicos, colaboraciones y nuevas conversaciones.",
  contactEmail: "pajaro.maca.arte@gmail.com",
  contactCity: "Villarrica, Chile",
  contactInstagramLabel: "Instagram",
  contactInstagramDetail: "@pajaro_maca",
  contactInstagramUrl: "https://instagram.com/pajaro_maca",
  contactPhoneLabel: "Teléfono",
  contactPhoneDetail: "+56 9 2928 0024",
  contactPhoneUrl: "tel:+56929280024",
  contactPortfolioLabel: "Portafolio escénico",
  contactPortfolioDetail: "Descargar PDF",
};

const sheetCopy = {
  _id: "scenicSheetCopy",
  _type: "scenicSheetCopy",
  title: "Ficha de obra · textos",
  isPublished: true,
  backLabel: "Volver a Escénico",
  kindObra: "Obra",
  kindVideoclip: "Videoclip",
  kindEspacio: "Espacio",
  premieredLabel: "Estrenada",
  aboutHeading: "SOBRE LA OBRA",
  artDirectionHeading: "RESEÑA DE DIRECCIÓN DE ARTE",
  castHeading: "CREADORES INTÉRPRETES",
  techHeading: "Ficha técnica",
};

const dir = mkdtempSync(path.join(tmpdir(), "sanity-escenico-pages-"));
const file = path.join(dir, "escenico-pages.ndjson");
writeFileSync(file, [landing, sheetCopy].map((doc) => JSON.stringify(doc)).join("\n") + "\n");

console.log(`Importing Escénico pages into ${PROJECT_ID}/${DATASET}`);

execFileSync(
  "npx",
  ["--yes", SANITY_CLI, "dataset", "import", "-p", PROJECT_ID, "-d", DATASET, "--replace", file],
  { cwd: root, stdio: "inherit", input: "y\n" },
);

console.log("Escénico pages import finished.");
