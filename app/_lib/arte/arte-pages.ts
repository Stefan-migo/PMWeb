/**
 * Editable copy and images for the Arte pages, one document per route:
 * landing (/arte), gallery (/arte/galeria), work detail (/arte/galeria/[slug]),
 * about (/arte/sobre-mi) and shop (/arte/tienda). The trajectory copy lives in
 * the `trajectory` document and is merged in `trajectory-source.ts`.
 *
 * Every loader returns null on missing document or Sanity failure so the pages
 * keep their approved static copy and images.
 */

import { toPlainParagraphs } from "@/app/_lib/pages/page-content";
import { readCopyText, type CopyText } from "@/app/_lib/content/copy-value";

type ScalarDoc = Record<string, unknown>;

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");
const list = (value: unknown): string[] =>
  (Array.isArray(value) ? value : []).map(text).filter((item) => item.length > 0);
const imageOf = (value: unknown): { src: string; alt: string } | null => {
  const candidate = value as { src?: unknown; alt?: unknown } | null | undefined;
  const src = text(candidate?.src);
  if (!src) return null;
  return { src, alt: text(candidate?.alt) };
};
const pick = <F extends string>(doc: ScalarDoc, fields: readonly F[]): Record<F, CopyText> =>
  Object.fromEntries(fields.map((field) => [field, readCopyText(doc, field)])) as Record<F, CopyText>;

// ---------------------------------------------------------------- landing

export const ARTE_LANDING_FIELDS = [
  "heroTitle",
  "heroKicker",
  "heroSubtitle",
  "heroPausedLabel",
  "heroSlideLabel",
  "heroSelectionLabel",
  "stripWord1",
  "stripWord2",
  "stripWord3",
  "galleryEyebrow",
  "galleryTitle",
  "galleryTitleEm",
  "galleryIntro",
  "miradaEyebrow",
  "miradaTitle",
  "miradaTitleEm",
  "miradaParagraph1",
  "miradaParagraph2",
  "miradaCtaLabel",
  "miradaTagline",
  "contactEyebrow",
  "contactTitle",
  "contactTitleEm",
  "contactParagraph",
  "contactCtaLabel",
] as const;

export type ArteLandingField = (typeof ARTE_LANDING_FIELDS)[number];

export interface ArteHeroSlide {
  src: string;
  alt: string;
  bg: string;
  ink: string;
}

export interface ArteLandingDoc {
  heroImages?: Array<{ src?: string | null; alt?: string | null; bg?: string | null; ink?: string | null } | null> | null;
  miradaImage?: { src?: string | null; alt?: string | null } | null;
  [field: string]: unknown;
}

export type ArteLandingCopy = Record<ArteLandingField, CopyText> & {
  heroImages: ArteHeroSlide[];
  miradaImage: { src: string; alt: string } | null;
};

export type ArteLandingLoader = () => Promise<ArteLandingDoc | null>;

export function toArteLandingCopy(doc: ArteLandingDoc | null | undefined): ArteLandingCopy | null {
  if (!doc) return null;
  const heroImages = (Array.isArray(doc.heroImages) ? doc.heroImages : [])
    .map((item) => {
      const src = text(item?.src);
      if (!src) return null;
      return {
        src,
        alt: text(item?.alt),
        bg: text(item?.bg) || "#ffffff",
        ink: text(item?.ink) || "#2b2238",
      };
    })
    .filter((item): item is ArteHeroSlide => item !== null);

  return {
    ...pick(doc, ARTE_LANDING_FIELDS),
    heroImages,
    miradaImage: imageOf(doc.miradaImage),
  };
}

async function loadLanding(): Promise<ArteLandingDoc | null> {
  const { fetchArteLandingDoc } = await import("@/sanity/queries/arte-pages");
  return fetchArteLandingDoc();
}

export async function getArteLanding(
  load: ArteLandingLoader = loadLanding,
): Promise<ArteLandingCopy | null> {
  try {
    return toArteLandingCopy(await load());
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- galería

export const ARTE_GALLERY_FIELDS = [
  "eyebrow",
  "pageTitle",
  "pageLead",
  "emptyLabel",
  "curationNote",
  "viewerEyebrow",
  "consultLabel",
] as const;

export type ArteGalleryField = (typeof ARTE_GALLERY_FIELDS)[number];
export type ArteGalleryCopyDoc = ScalarDoc;
export type ArteGalleryCopy = Record<ArteGalleryField, CopyText>;
export type ArteGalleryLoader = () => Promise<ArteGalleryCopyDoc | null>;

export function toArteGalleryCopy(doc: ArteGalleryCopyDoc | null | undefined): ArteGalleryCopy | null {
  if (!doc) return null;
  return pick(doc, ARTE_GALLERY_FIELDS);
}

async function loadGallery(): Promise<ArteGalleryCopyDoc | null> {
  const { fetchArteGalleryCopyDoc } = await import("@/sanity/queries/arte-pages");
  return fetchArteGalleryCopyDoc();
}

export async function getArteGalleryCopy(
  load: ArteGalleryLoader = loadGallery,
): Promise<ArteGalleryCopy | null> {
  try {
    return toArteGalleryCopy(await load());
  } catch {
    return null;
  }
}

// ----------------------------------------------------------- detalle de obra

export const ARTE_WORK_DETAIL_FIELDS = [
  "backLabel",
  "notFoundTitle",
  "notFoundBackLabel",
  "relatedHeading",
] as const;

export type ArteWorkDetailField = (typeof ARTE_WORK_DETAIL_FIELDS)[number];
export type ArteWorkDetailCopyDoc = ScalarDoc;
export type ArteWorkDetailCopy = Record<ArteWorkDetailField, CopyText>;
export type ArteWorkDetailLoader = () => Promise<ArteWorkDetailCopyDoc | null>;

export function toArteWorkDetailCopy(
  doc: ArteWorkDetailCopyDoc | null | undefined,
): ArteWorkDetailCopy | null {
  if (!doc) return null;
  return pick(doc, ARTE_WORK_DETAIL_FIELDS);
}

async function loadWorkDetail(): Promise<ArteWorkDetailCopyDoc | null> {
  const { fetchArteWorkDetailCopyDoc } = await import("@/sanity/queries/arte-pages");
  return fetchArteWorkDetailCopyDoc();
}

export async function getArteWorkDetailCopy(
  load: ArteWorkDetailLoader = loadWorkDetail,
): Promise<ArteWorkDetailCopy | null> {
  try {
    return toArteWorkDetailCopy(await load());
  } catch {
    return null;
  }
}

// --------------------------------------------------------------- mi mirada

export const ARTE_SOBRE_MI_FIELDS = [
  "eyebrow",
  "pageTitle",
  "pageTitleEm",
  "pageLead",
  "statementHeading",
  "instagramLabel",
  "instagramUrl",
  "ctaPrimaryLabel",
  "ctaSecondaryLabel",
] as const;

export type ArteSobreMiField = (typeof ARTE_SOBRE_MI_FIELDS)[number];

export interface ArteSobreMiDoc {
  statementBody?: unknown;
  showStatementBody?: boolean | null;
  image?: { src?: string | null; alt?: string | null } | null;
  [field: string]: unknown;
}

export type ArteSobreMiCopy = Record<ArteSobreMiField, CopyText> & {
  statementParagraphs: string[] | undefined;
  image: { src: string; alt: string } | null;
};

export type ArteSobreMiLoader = () => Promise<ArteSobreMiDoc | null>;

export function toArteSobreMiCopy(doc: ArteSobreMiDoc | null | undefined): ArteSobreMiCopy | null {
  if (!doc) return null;
  const body = toPlainParagraphs(doc.statementBody);
  const hidden = doc.showStatementBody === false;
  return {
    ...pick(doc, ARTE_SOBRE_MI_FIELDS),
    statementParagraphs: hidden ? [] : body.length > 0 ? body : undefined,
    image: imageOf(doc.image),
  };
}

async function loadSobreMi(): Promise<ArteSobreMiDoc | null> {
  const { fetchArteSobreMiDoc } = await import("@/sanity/queries/arte-pages");
  return fetchArteSobreMiDoc();
}

export async function getArteSobreMi(
  load: ArteSobreMiLoader = loadSobreMi,
): Promise<ArteSobreMiCopy | null> {
  try {
    return toArteSobreMiCopy(await load());
  } catch {
    return null;
  }
}

// ------------------------------------------------------------------ tienda

export const ARTE_TIENDA_FIELDS = [
  "eyebrow",
  "pageTitle",
  "pageLead",
  "shippingHeading",
] as const;

export type ArteTiendaField = (typeof ARTE_TIENDA_FIELDS)[number];

export interface ArteTiendaProduct {
  label: string;
  name: string;
  detail: string;
  price: string;
  image: { src: string; alt: string } | null;
}

export interface ArteTiendaDoc {
  shippingParagraphs?: (string | null)[] | null;
  products?: Array<{
    label?: string | null;
    name?: string | null;
    detail?: string | null;
    price?: string | null;
    image?: { src?: string | null; alt?: string | null } | null;
  } | null> | null;
  [field: string]: unknown;
}

export type ArteTiendaCopy = Record<ArteTiendaField, CopyText> & {
  shippingParagraphs: string[];
  products: ArteTiendaProduct[];
};

export type ArteTiendaLoader = () => Promise<ArteTiendaDoc | null>;

export function toArteTiendaCopy(doc: ArteTiendaDoc | null | undefined): ArteTiendaCopy | null {
  if (!doc) return null;
  const products = (Array.isArray(doc.products) ? doc.products : [])
    .map((item) => {
      const name = text(item?.name);
      if (!name) return null;
      return {
        label: text(item?.label) || name,
        name,
        detail: text(item?.detail),
        price: text(item?.price),
        image: imageOf(item?.image),
      };
    })
    .filter((item): item is ArteTiendaProduct => item !== null);

  return {
    ...pick(doc, ARTE_TIENDA_FIELDS),
    shippingParagraphs: list(doc.shippingParagraphs),
    products,
  };
}

async function loadTienda(): Promise<ArteTiendaDoc | null> {
  const { fetchArteTiendaDoc } = await import("@/sanity/queries/arte-pages");
  return fetchArteTiendaDoc();
}

export async function getArteTienda(
  load: ArteTiendaLoader = loadTienda,
): Promise<ArteTiendaCopy | null> {
  try {
    return toArteTiendaCopy(await load());
  } catch {
    return null;
  }
}
