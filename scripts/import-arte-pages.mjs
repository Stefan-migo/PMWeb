#!/usr/bin/env node
/**
 * One-off import of the editable Arte pages:
 *  - arteLanding (hero images/copy, gallery, mirada, contact)
 *  - arteGalleryCopy, arteWorkDetailCopy, arteSobreMi, arteTienda
 *  - trajectory: keeps its arrays and adds the page copy labels
 *
 * Uploads the approved static images to cdn.sanity.io using the logged-in
 * Sanity CLI user. No tokens are read or printed.
 *
 * Run: node scripts/import-arte-pages.mjs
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
const asset = (relative, alt, extra = {}) => {
  const abs = path.join(root, "public", relative);
  if (!existsSync(abs)) throw new Error(`Missing image: ${abs}`);
  return {
    _type: "image",
    _sanityAsset: `image@${pathToFileURL(abs).href}`,
    alt,
    ...extra,
  };
};
const block = (key, text) => ({
  _key: key,
  _type: "block",
  children: [{ _key: `${key}-span`, _type: "span", marks: [], text }],
  markDefs: [],
  style: "normal",
});

const heroSlides = [
  ["01", "Figura negra en postura invertida, cabello violeta y vestimenta verde sobre rojo", "#ce0700", "#fff8e8"],
  ["02", "Figura negra en equilibrio sobre las manos, cabello rojo y vestimenta clara sobre violeta", "#8800d0", "#fff8e8"],
  ["03", "Figura en movimiento con cabello violeta dentro de un círculo de línea negra", "#ffffff", "#2b2238"],
  ["04", "Figura verde y turquesa vertiendo agua de un cántaro, sobre un óvalo azul", "#faf7f0", "#193c8c"],
  ["05", "Figura violeta sentada entre estrellas y motivos vegetales", "#ffffff", "#2b2238"],
  ["06", "Figura verde y turquesa con los brazos en alto entre hojas y lluvia, dentro de un óvalo verde oliva", "#ffffff", "#2b2238"],
  ["07", "Figura fucsia con flores dibujadas sobre la piel y cabello ondulado, dentro de un arco rojo profundo", "#000000", "#fff8e8"],
  ["08", "Figura amarilla flotando con el brazo en alto sobre un campo naranja lleno de destellos", "#ffffff", "#2b2238"],
];

const landing = {
  _id: "arteLanding",
  _type: "arteLanding",
  title: "Arte · landing",
  isPublished: true,
  heroImages: heroSlides.map(([code, alt, bg, ink]) => ({
    _key: `hero-${code}`,
    ...asset(`design/arte/hero/obra-${code}.webp`, alt, { bg, ink }),
  })),
  heroTitle: "La vida en otros colores.",
  heroKicker: "CUERPO · COLOR · IMAGINACIÓN",
  heroSubtitle: "Un universo en movimiento",
  heroPausedLabel: "PAUSA PARA CONTEMPLAR",
  heroSlideLabel: "Obra visual",
  heroSelectionLabel: "Selección de ilustraciones",
  stripWord1: "Lo natural",
  stripWord2: "Lo sensible",
  stripWord3: "Lo imaginado",
  galleryEyebrow: "01 / Obra visual",
  galleryTitle: "Un mundo para",
  galleryTitleEm: "mirar de cerca.",
  galleryIntro:
    "Recorre las obras a tu ritmo.\nAbre cada imagen para verla completa\ny descubrir sus detalles.",
  miradaEyebrow: "02 / Una mirada, muchos lenguajes",
  miradaTitle: "Entre el cuerpo",
  miradaTitleEm: "silvestre.",
  miradaParagraph1:
    "En este universo visual, los cuerpos se entrelazan con hojas, animales y símbolos. El color transforma lo familiar: una gallina, un gesto o una figura humana se abren a otras posibilidades.",
  miradaParagraph2:
    "La línea reúne estas imágenes como un hilo común. A veces intensa y vibrante; otras, suave y silenciosa.",
  miradaCtaLabel: "Descubrir el universo escénico",
  miradaTagline: "CUERPO · NATURALEZA · IMAGINACIÓN",
  miradaImage: asset(
    "design/arte/obra-08.webp",
    "Figura azul de cabello abundante con bambú al fondo",
  ),
  contactEyebrow: "03 / Sigamos la conversación",
  contactTitle: "¿Una obra te",
  contactTitleEm: "sentir algo?",
  contactParagraph:
    "Para consultar por una pieza, proponer una colaboración o conocer más del trabajo de Pájaro Maca.",
  contactCtaLabel: "Escríbeme en Instagram",
};

const galleryCopy = {
  _id: "arteGalleryCopy",
  _type: "arteGalleryCopy",
  title: "Galería · textos",
  isPublished: true,
  eyebrow: "01 / Obra visual",
  pageTitle: "Galería",
  pageLead:
    "Una selección de mis obras organizadas por categoría. Abre cada pieza para verla completa y recorrer la selección con el teclado.",
  emptyLabel: "Todavía no hay obras en esta categoría.",
  curationNote:
    "Agrupaciones curatoriales propuestas para esta selección. Las piezas sin título confirmado se presentan como «Sin título».",
  viewerEyebrow: "PÁJARO MACA · OBRA VISUAL",
  consultLabel: "Consultar por esta obra",
};

const workDetailCopy = {
  _id: "arteWorkDetailCopy",
  _type: "arteWorkDetailCopy",
  title: "Detalle de obra · textos",
  isPublished: true,
  backLabel: "Volver a la galería",
  notFoundTitle: "Obra no encontrada",
  notFoundBackLabel: "Volver a la galería",
  relatedHeading: "Obras Relacionadas",
};

const sobreMi = {
  _id: "arteSobreMi",
  _type: "arteSobreMi",
  title: "Mi mirada",
  isPublished: true,
  eyebrow: "Mi mirada",
  pageTitle: "Mi",
  pageTitleEm: "mirada.",
  pageLead:
    "Artista visual. Trabajo el color, la línea y lo simbólico como un mismo lenguaje.",
  statementHeading: "Artist statement",
  statementBody: [
    block(
      "statement-p1",
      "Soy artista visual con una trayectoria dedicada a la exploración de formas y colores que conectan lo contemporáneo con lo tradicional.",
    ),
    block(
      "statement-p2",
      "Mi trabajo ha sido exhibido en galerías y espacios culturales de Chile y Latinoamérica, buscando siempre crear piezas que generen reflexión y conexión con el espectador.",
    ),
  ],
  image: asset("design/arte/obra-08.webp", "Figura azul de cabello abundante con bambú al fondo"),
  instagramLabel: "@pajaro_maca",
  instagramUrl: "https://www.instagram.com/pajaro_maca/",
  ctaPrimaryLabel: "Ver la trayectoria",
  ctaSecondaryLabel: "Explorar las obras",
};

const tienda = {
  _id: "arteTienda",
  _type: "arteTienda",
  title: "Tienda",
  isPublished: true,
  eyebrow: "Obra impresa",
  pageTitle: "Tienda",
  pageLead:
    "Adquiere impresiones de alta calidad de mis obras. Cada print es producido con materiales de primera calidad.",
  products: [1, 2, 3, 4, 5, 6].map((product) => ({
    _key: `product-${product}`,
    label: `Producto ${product}`,
    name: `Título de Obra ${product}`,
    detail: "Print sobre lienzo",
    price: "$XX.XXX",
  })),
  shippingHeading: "Información de Envíos",
  shippingParagraphs: [
    "Realizamos envíos a todo Chile. Los tiempos de producción son de 3-5 días hábiles. Para envíos internacionales, contáctame directamente.",
    "Métodos de pago: Mercado Pago, Transferencia bancaria",
  ],
};

const query = `${encodeURIComponent('*[_id=="trajectory"][0]{currentShows[]{title,venue,year,date}, pastShows[]{title,venue,year}, education[]{title,meta}, awards[]{title,meta}}')}`;
const existing = await fetch(
  `https://${PROJECT_ID}.apicdn.sanity.io/v2025-02-19/data/query/${DATASET}?query=${query}`,
).then((response) => response.json());
const current = existing.result ?? {};
const trajectory = {
  _id: "trajectory",
  _type: "trajectory",
  title: "Trayectoria",
  isPublished: true,
  currentShows: (current.currentShows ?? []).map((row, index) => ({ _key: `current-${index + 1}`, ...row })),
  pastShows: (current.pastShows ?? []).map((row, index) => ({ _key: `past-${index + 1}`, ...row })),
  education: (current.education ?? []).map((row, index) => ({ _key: `edu-${index + 1}`, ...row })),
  awards: (current.awards ?? []).map((row, index) => ({ _key: `award-${index + 1}`, ...row })),
  pageEyebrow: "Trayectoria",
  pageTitle: "El recorrido de",
  pageTitleEm: "la obra.",
  pageLead:
    "Exposiciones, formación y reconocimientos. Un recorrido por los espacios donde el trabajo ha estado en diálogo con el público.",
  currentLabel: "Actualmente en exhibición",
  showsHeading: "Exposiciones",
  educationHeading: "Formación",
  awardsHeading: "Reconocimientos",
  ctaContactLabel: "Escribirme",
  ctaAboutLabel: "Mi mirada",
};

const documents = [landing, galleryCopy, workDetailCopy, sobreMi, tienda, trajectory];
const dir = mkdtempSync(path.join(tmpdir(), "sanity-arte-pages-"));
const file = path.join(dir, "arte-pages.ndjson");
writeFileSync(file, documents.map((doc) => JSON.stringify(doc)).join("\n") + "\n");

console.log(`Importing Arte pages into ${PROJECT_ID}/${DATASET}`);

execFileSync(
  "npx",
  ["--yes", SANITY_CLI, "dataset", "import", "-p", PROJECT_ID, "-d", DATASET, "--replace", file],
  { cwd: root, stdio: "inherit", input: "y\n" },
);

console.log("Arte pages import finished.");
