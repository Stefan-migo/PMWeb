#!/usr/bin/env node
/**
 * One-off import of the editable copy and images of the Tatuajes section.
 *
 * Creates the `tattooCopy` document with the approved copy and uploads the
 * hero carousel images and the Sobre mí photo to cdn.sanity.io using the
 * logged-in Sanity CLI user. No tokens are read or printed.
 *
 * Run: node scripts/import-tattoo-copy.mjs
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
const publicAsset = (relative) => {
  const file = path.join(root, "public", relative);
  if (!existsSync(file)) throw new Error(`Missing image: ${file}`);
  return {
    _type: "image",
    _sanityAsset: `image@${pathToFileURL(file).href}`,
  };
};

const doc = {
  _id: "tattooCopy",
  _type: "tattooCopy",
  title: "Tatuajes · textos e imágenes",
  isPublished: true,
  heroImages: [
    { _key: "hero-1", ...publicAsset("design/tatuajes-redesign/tattoo-2.webp"), alt: "Tatuaje botánico sobre el hombro" },
    { _key: "hero-2", ...publicAsset("design/tatuajes-redesign/tattoo-1.webp"), alt: "Tatuaje de corazón y flores" },
    { _key: "hero-3", ...publicAsset("design/tatuajes-redesign/tattoo-4.webp"), alt: "Tatuaje de ave en vuelo" },
  ],
  aboutImage: {
    ...publicAsset("design/tatuajes-redesign/tattoo-detail.webp"),
    alt: "Detalle de un tatuaje ornamental realizado por Pájaro Maca",
  },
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
  aboutImageLabel: "El detalle también cuenta una historia.",
  aboutEyebrow: "03 / Sobre mí",
  aboutTitle: "Mi trazo.",
  aboutTitleEm: "Tu historia.",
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

const dir = mkdtempSync(path.join(tmpdir(), "sanity-tattoo-copy-"));
const file = path.join(dir, "tattoo-copy.ndjson");
writeFileSync(file, JSON.stringify(doc) + "\n");

console.log(`Importing tattooCopy into ${PROJECT_ID}/${DATASET}`);

execFileSync(
  "npx",
  ["--yes", SANITY_CLI, "dataset", "import", "-p", PROJECT_ID, "-d", DATASET, "--replace", file],
  { cwd: root, stdio: "inherit", input: "y\n" },
);

console.log("Tattoo copy import finished.");
