#!/usr/bin/env node
/**
 * One-off import of the editable pages of the Tatuajes section.
 *
 * Creates one document per route (`tattooLanding`, `tattooPortfolioCopy`,
 * `tattooDesignsCopy`, `tattooSobreMi`, `tattooCuidados`, `tattooCotizar`)
 * with the approved copy. Images reuse the assets already uploaded to the
 * project; no tokens are read or printed.
 *
 * Run: node scripts/import-tattoo-pages.mjs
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

const imageRef = (ref, alt) => ({
  _type: "image",
  asset: { _type: "reference", _ref: ref },
  alt,
});

const block = (key, text) => ({
  _key: key,
  _type: "block",
  children: [{ _key: `${key}-span`, _type: "span", marks: [], text }],
  markDefs: [],
  style: "normal",
});

const landing = {
  _id: "tattooLanding",
  _type: "tattooLanding",
  title: "Landing Page",
  isPublished: true,
  heroImages: [
    { _key: "hero-1", ...imageRef("image-e49f099a70c1a96750fbecf4afb86ebf2f1ed3ec-1800x1013-webp", "Tatuaje botánico sobre el hombro") },
    { _key: "hero-2", ...imageRef("image-4af9641077d9d879460adf09c4621f473d78f50e-1800x1013-webp", "Tatuaje de corazón y flores") },
    { _key: "hero-3", ...imageRef("image-d370b43ddc52f1c1bb030cd96e190c109bc54f40-1800x1013-webp", "Tatuaje de ave en vuelo") },
  ],
  landingIntroClaim: "Un trazo. Una historia. Tu piel.",
  landingIntroNote: "Diseños pensados para acompañarte por mucho tiempo.",
  landingWorkEyebrow: "01 / Trabajo reciente",
  landingWorkTitle: "El arte de",
  landingWorkTitleEm: "hacerlo tuyo.",
  landingWorkAside: "Botánica, fauna y universos personales.\nUn recorrido por mis últimos trabajos.",
  landingWorkCta: "Ver portafolio completo",
  landingWorkFooter: "Una selección de mi trabajo",
  landingWorkMore: "Ver más tatuajes",
  landingWorkLess: "Ver menos",
  landingDesignsEyebrow: "02 / Piezas para elegir",
  landingDesignsTitle: "Una idea esperando",
  landingDesignsTitleEm: "encontrarte.",
  landingDesignsAside: "Explora ideas listas para llevar a tu piel\no adaptar contigo.",
  landingDesignsCta: "Ver diseños disponibles",
  landingAboutEyebrow: "03 / Sobre mí",
  landingAboutTitle: "Una colaboración",
  landingAboutTitleEm: "en la piel.",
  landingAboutText1:
    "Soy tatuadora y artista visual. Creo diseños personalizados que convierten historias, símbolos e intuiciones en piezas únicas.",
  landingAboutText2:
    "Cada sesión comienza escuchando tu idea. Juntos definimos el lenguaje visual, la ubicación y el tamaño para que el resultado se sienta verdaderamente tuyo.",
  landingAboutCta: "Conoce mi universo",
  landingAboutLocation: "Villarrica, Chile",
  landingAboutImage: imageRef("image-0ba423135df25e397b3650580945264ba5d0ad5b-1800x1013-webp", "Tatuaje floral en las piernas"),
  landingQuoteEyebrow: "04 / Tu idea, el primer paso",
  landingQuoteTitle: "Todo empieza",
  landingQuoteTitleEm: "con un «¿y si…?»",
  landingQuoteText: "Cuéntame qué tienes en mente.\nLe damos forma, juntos.",
  landingQuoteCta: "Solicitar cotización",
  landingQuoteSteps: [
    { _key: "step-1", title: "Tu idea", text: "Una historia, un símbolo o una referencia visual. No necesitas tener todo resuelto." },
    { _key: "step-2", title: "El lugar y el tamaño", text: "Dónde te gustaría llevarlo y sus medidas aproximadas." },
    { _key: "step-3", title: "Lo creamos contigo", text: "Con esa información puedo orientarte sobre el diseño, el valor y la disponibilidad." },
  ],
  landingCareEyebrow: "05 / Después de la sesión",
  landingCareTitle: "El cuidado también",
  landingCareTitleEm: "arte.",
  landingCareText:
    "Cuida tu tatuaje desde el primer día. La guía completa te acompaña paso a paso durante la cicatrización.",
  landingCareCta: "Leer guía de cuidados",
  landingCarePoints: ["Lava suavemente", "Hidrata con una capa fina", "Evita sol, piscinas y fricción"],
};

const portfolio = {
  _id: "tattooPortfolioCopy",
  _type: "tattooPortfolioCopy",
  title: "Portafolio · textos",
  isPublished: true,
  portfolioEyebrow: "01 / TRABAJO EN PIEL",
  portfolioTitle: "Portafolio",
  portfolioTitleEm: "en la piel.",
  portfolioLead:
    "Cada pieza es única, creada especialmente para cada persona. Un recorrido por historias que encontraron su forma.",
  portfolioAside: "UN TRAZO.\nUNA HISTORIA.\nTU PIEL.",
  portfolioEndCaption: "HASTA AQUÍ, UNA PEQUEÑA SELECCIÓN.",
  portfolioIgCta: "Más en Instagram",
  portfolioCtaEyebrow: "TU HISTORIA TODAVÍA NO ESTÁ AQUÍ",
  portfolioCtaTitle: "Hagámosle",
  portfolioCtaTitleEm: "un lugar.",
  portfolioCtaLabel: "Hablemos de tu idea",
};

const designs = {
  _id: "tattooDesignsCopy",
  _type: "tattooDesignsCopy",
  title: "Diseños disponibles · textos",
  isPublished: true,
  designsEyebrow: "02 / DISEÑOS DISPONIBLES",
  designsTitle: "Una idea",
  designsTitleEm: "esperando encontrarte.",
  designsLead:
    "Explora piezas para llevar a tu piel. Si alguna ya está reservada, podemos conversar sobre una variación personalizada.",
  designsAsideNote: "PIEZAS DISPONIBLES",
  designsFootnote: "Las imágenes muestran las piezas sobre piel como referencia de su composición.",
  designsProcessEyebrow: "DEL CATÁLOGO A TU PIEL",
  designsProcessTitle: "Así lo",
  designsProcessTitleEm: "hacemos tuyo.",
  designsProcessSteps: [
    { _key: "dstep-1", title: "Elige una pieza", text: "Escríbeme indicando el nombre del diseño que te interesa." },
    { _key: "dstep-2", title: "Ajustamos los detalles", text: "Conversamos sobre ubicación, tamaño y cualquier adaptación." },
    { _key: "dstep-3", title: "Confirmamos tu fecha", text: "Con el diseño listo, coordinamos la sesión y la reserva." },
  ],
  designsCtaEyebrow: "¿ENCONTRASTE TU PIEZA?",
  designsCtaTitle: "Del papel a",
  designsCtaTitleEm: "tu piel.",
  designsCtaLabel: "Consultar un diseño",
};

const sobreMi = {
  _id: "tattooSobreMi",
  _type: "tattooSobreMi",
  title: "Sobre mí",
  isPublished: true,
  aboutImage: imageRef("image-79e7394dcb1576bf901878f3ee2c24878596cde4-1080x1080-webp", "Detalle de un tatuaje ornamental realizado por Pájaro Maca"),
  aboutImageLabel: "El detalle también cuenta una historia.",
  aboutEyebrow: "03 / Sobre mí",
  aboutTitle: "Mi trazo.",
  aboutTitleEm: "Tu historia.",
  aboutStory: [
    block("tattoo-p1", "Soy tatuadora y artista visual."),
    block(
      "tattoo-p2",
      "Mi pasión por el arte me llevó a especializarme en diseños personalizados que cuentan historias únicas en la piel de cada persona.",
    ),
    block(
      "tattoo-p3",
      "Cada tatuaje es una colaboración entre tú y yo. Me gusta conocer la historia detrás de cada diseño antes de empezar a tatuar.",
    ),
  ],
  aboutPlaceEyebrow: "01 / Dónde",
  aboutPlaceTitle: "Villarrica, Chile",
  aboutPlaceText: "Diseño personalizado, en el sur.",
  aboutScheduleEyebrow: "02 / Cuándo",
  aboutScheduleTitle: "Lunes a sábado",
  aboutScheduleText: "10:00 — 19:00",
  aboutContactEyebrow: "03 / Conversemos",
  aboutContactTitle: "Tu idea es el comienzo",
  aboutContactText: "Hablemos de tu próxima pieza.",
  aboutPhilosophyEyebrow: "Una colaboración en la piel",
  aboutPhilosophyQuote: "Antes de dibujar,",
  aboutPhilosophyQuoteEm: "me gusta escuchar.",
  aboutStylesEyebrow: "Lenguajes que exploro",
  aboutStylesTitle: "Un universo.",
  aboutStylesTitleEm: "Muchos trazos.",
  aboutStylesText: "Cada idea encuentra su propio lenguaje visual.",
  aboutStylesCta: "Explorar mi trabajo",
  universeStyles: ["Blackwork", "Dotwork", "Geométrico", "Neo-tradicional", "Linework"],
  aboutCtaEyebrow: "Una idea. Una conversación.",
  aboutCtaTitle: "Lo creamos",
  aboutCtaTitleEm: "juntos.",
  aboutCtaLabel: "Hablemos de tu idea",
};

const cuidados = {
  _id: "tattooCuidados",
  _type: "tattooCuidados",
  title: "Cuidados · textos",
  isPublished: true,
  careEyebrow: "04 / Después de la sesión",
  careTitle: "El cuidado también",
  careTitleEm: "arte.",
  careLead: "Una guía clara para acompañar tu piel durante las primeras semanas de cicatrización.",
  carePrintLabel: "Guardar guía / PDF",
  carePrintNote: "Para tenerla a mano.",
  carePrintSmall: "Usa «Guardar como PDF» al imprimir.",
  careStepsEyebrow: "Paso a paso",
  careStepsTitle: "Cada etapa,",
  careStepsTitleEm: "su cuidado.",
  careCaption: "Sigue las indicaciones que recibiste durante tu sesión.",
  careSignalsEyebrow: "Conoce las señales",
  careSignalsTitle: "Escucha",
  careSignalsTitleEm: "tu piel.",
  careSignalsNormalTitle: "Es normal",
  careSignalsNormalItems: [
    "Sensibilidad o leve enrojecimiento al inicio.",
    "Picazón y descamación durante la renovación.",
    "Que el tatuaje se vea más opaco por unos días.",
  ],
  careSignalsAlertTitle: "Consulta a un profesional",
  careSignalsAlertText:
    "Ante fiebre, pus, dolor creciente o enrojecimiento que se expande, busca atención de un profesional de salud.",
  careAvoidEyebrow: "Protege el proceso",
  careAvoidTitle: "Evita durante",
  careAvoidTitleEm: "2 a 4 semanas.",
  careContactTitle: "¿Tienes",
  careContactTitleEm: "alguna duda?",
  careContactText:
    "Si tienes dudas sobre tu sesión o el proceso de cicatrización, puedes escribirme. Para síntomas de alarma, consulta siempre a un profesional de salud.",
  careContactCta: "Consultar por WhatsApp",
};

const cotizar = {
  _id: "tattooCotizar",
  _type: "tattooCotizar",
  title: "Cómo cotizar · textos",
  isPublished: true,
  quoteEyebrow: "05 / El primer paso",
  quoteTitle: "Cuéntame",
  quoteTitleEm: "tu idea.",
  quoteLead:
    "Cada tatuaje comienza con una conversación. Comparte tu idea, ubicación y tamaño para orientarte sobre el diseño, el valor y la disponibilidad.",
  quoteAside: "De una idea\na algo tuyo.",
  quoteAsideEyebrow: "Una conversación, sin prisa",
  quoteAsideTitle: "Le damos forma",
  quoteAsideTitleEm: "juntos.",
  quoteAsideText:
    "Completa estos tres datos y prepara tu mensaje. Podrás revisarlo y copiarlo antes de escribirme por Instagram.",
  quoteAsideLocation: "Villarrica, Chile",
  quoteAsideHours: "Lunes a sábado · 10:00 — 19:00",
  quoteAsideInspiration: "¿Buscas inspiración?",
  quoteProcessEyebrow: "El proceso",
  quoteProcessTitle: "De la idea",
  quoteProcessTitleEm: "a la sesión.",
  quoteFaqEyebrow: "Antes de empezar",
  quoteFaqTitle: "Quizás te",
  quoteFaqTitleEm: "preguntabas…",
};

const documents = [landing, portfolio, designs, sobreMi, cuidados, cotizar];
const dir = mkdtempSync(path.join(tmpdir(), "sanity-tattoo-pages-"));
const file = path.join(dir, "tattoo-pages.ndjson");
writeFileSync(file, documents.map((doc) => JSON.stringify(doc)).join("\n") + "\n");

console.log(`Importing ${documents.length} tattoo page documents into ${PROJECT_ID}/${DATASET}`);

execFileSync(
  "npx",
  ["--yes", SANITY_CLI, "dataset", "import", "-p", PROJECT_ID, "-d", DATASET, "--replace", file],
  { cwd: root, stdio: "inherit", input: "y\n" },
);

console.log("Tattoo pages import finished.");
