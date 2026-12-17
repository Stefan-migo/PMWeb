/**
 * Editable copy and images for the Tatuajes section, one document per page.
 *
 * Each Sanity document maps to one route (`/tatuajes`, `/tatuajes/portafolio`,
 * `/tatuajes/disenos-disponibles`, `/tatuajes/sobre-mi`, `/tatuajes/cuidados`,
 * `/tatuajes/cotizar`). When a document is missing, unpublished or Sanity is
 * unreachable the page keeps its approved static copy and images.
 */

import { toPlainParagraphs } from "@/app/_lib/pages/page-content";
import { readCopyText, type CopyText } from "@/app/_lib/content/copy-value";

export interface TattooCopyStep {
  title: string;
  text: string;
}

export interface TattooCopyImage {
  src: string;
  alt: string;
}

type ScalarDoc = Record<string, unknown>;

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

const list = (value: unknown): string[] =>
  (Array.isArray(value) ? value : []).map(text).filter((item) => item.length > 0);

const steps = (value: unknown): TattooCopyStep[] =>
  (Array.isArray(value) ? value : [])
    .map((item) => ({
      title: text((item as ScalarDoc)?.title),
      text: text((item as ScalarDoc)?.text),
    }))
    .filter((step) => step.title.length > 0 && step.text.length > 0);

const image = (value: unknown): TattooCopyImage | null => {
  const candidate = value as { src?: unknown; alt?: unknown } | null | undefined;
  const src = text(candidate?.src);
  if (!src) return null;
  return { src, alt: text(candidate?.alt) };
};

const images = (value: unknown): TattooCopyImage[] =>
  (Array.isArray(value) ? value : [])
    .map((item) => image(item))
    .filter((item): item is TattooCopyImage => item !== null);

const pickText = <F extends string>(doc: ScalarDoc, fields: readonly F[]): Record<F, CopyText> =>
  Object.fromEntries(fields.map((field) => [field, readCopyText(doc, field)])) as Record<F, CopyText>;

async function loadOrNull<D, T>(
  load: () => Promise<D | null>,
  normalize: (doc: D | null | undefined) => T | null,
): Promise<T | null> {
  try {
    return normalize(await load());
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- landing

export const TATTOO_LANDING_FIELDS = [
  "landingIntroClaim",
  "landingIntroNote",
  "landingWorkEyebrow",
  "landingWorkTitle",
  "landingWorkTitleEm",
  "landingWorkAside",
  "landingWorkCta",
  "landingWorkFooter",
  "landingWorkMore",
  "landingWorkLess",
  "landingDesignsEyebrow",
  "landingDesignsTitle",
  "landingDesignsTitleEm",
  "landingDesignsAside",
  "landingDesignsCta",
  "landingAboutEyebrow",
  "landingAboutTitle",
  "landingAboutTitleEm",
  "landingAboutText1",
  "landingAboutText2",
  "landingAboutCta",
  "landingAboutLocation",
  "landingQuoteEyebrow",
  "landingQuoteTitle",
  "landingQuoteTitleEm",
  "landingQuoteText",
  "landingQuoteCta",
  "landingCareEyebrow",
  "landingCareTitle",
  "landingCareTitleEm",
  "landingCareText",
  "landingCareCta",
] as const;

export type TattooLandingField = (typeof TATTOO_LANDING_FIELDS)[number];

export interface TattooLandingDoc {
  heroImages?: Array<{ src?: string | null; alt?: string | null } | null> | null;
  landingAboutImage?: { src?: string | null; alt?: string | null } | null;
  landingQuoteSteps?: Array<Partial<Record<keyof TattooCopyStep, string | null>> | null> | null;
  landingCarePoints?: (string | null)[] | null;
  [field: string]: unknown;
}

export type TattooLandingCopy = Record<TattooLandingField, CopyText> & {
  heroImages: TattooCopyImage[];
  landingAboutImage: TattooCopyImage | null;
  landingQuoteSteps: TattooCopyStep[];
  landingCarePoints: string[];
};

export type TattooLandingLoader = () => Promise<TattooLandingDoc | null>;

export function toTattooLanding(doc: TattooLandingDoc | null | undefined): TattooLandingCopy | null {
  if (!doc) return null;
  return {
    ...pickText(doc, TATTOO_LANDING_FIELDS),
    heroImages: images(doc.heroImages),
    landingAboutImage: image(doc.landingAboutImage),
    landingQuoteSteps: steps(doc.landingQuoteSteps),
    landingCarePoints: list(doc.landingCarePoints),
  };
}

async function loadLanding(): Promise<TattooLandingDoc | null> {
  const { fetchTattooLandingDoc } = await import("@/sanity/queries/tattoo-pages");
  return fetchTattooLandingDoc();
}

export async function getTattooLanding(
  load: TattooLandingLoader = loadLanding,
): Promise<TattooLandingCopy | null> {
  return loadOrNull(load, toTattooLanding);
}

// -------------------------------------------------------------- portafolio

export const TATTOO_PORTFOLIO_FIELDS = [
  "portfolioEyebrow",
  "portfolioTitle",
  "portfolioTitleEm",
  "portfolioLead",
  "portfolioAside",
  "portfolioEndCaption",
  "portfolioIgCta",
  "portfolioCtaEyebrow",
  "portfolioCtaTitle",
  "portfolioCtaTitleEm",
  "portfolioCtaLabel",
] as const;

export type TattooPortfolioField = (typeof TATTOO_PORTFOLIO_FIELDS)[number];

export type TattooPortfolioCopyDoc = ScalarDoc;

export type TattooPortfolioCopy = Record<TattooPortfolioField, CopyText>;

export type TattooPortfolioLoader = () => Promise<TattooPortfolioCopyDoc | null>;

export function toTattooPortfolioCopy(
  doc: TattooPortfolioCopyDoc | null | undefined,
): TattooPortfolioCopy | null {
  if (!doc) return null;
  return pickText(doc, TATTOO_PORTFOLIO_FIELDS);
}

async function loadPortfolio(): Promise<TattooPortfolioCopyDoc | null> {
  const { fetchTattooPortfolioCopyDoc } = await import("@/sanity/queries/tattoo-pages");
  return fetchTattooPortfolioCopyDoc();
}

export async function getTattooPortfolioCopy(
  load: TattooPortfolioLoader = loadPortfolio,
): Promise<TattooPortfolioCopy | null> {
  return loadOrNull(load, toTattooPortfolioCopy);
}

// ------------------------------------------------------------------ diseños

export const TATTOO_DESIGNS_FIELDS = [
  "designsEyebrow",
  "designsTitle",
  "designsTitleEm",
  "designsLead",
  "designsAsideNote",
  "designsFootnote",
  "designsProcessEyebrow",
  "designsProcessTitle",
  "designsProcessTitleEm",
  "designsCtaEyebrow",
  "designsCtaTitle",
  "designsCtaTitleEm",
  "designsCtaLabel",
] as const;

export type TattooDesignsField = (typeof TATTOO_DESIGNS_FIELDS)[number];

export interface TattooDesignsCopyDoc {
  designsProcessSteps?: Array<Partial<Record<keyof TattooCopyStep, string | null>> | null> | null;
  [field: string]: unknown;
}

export type TattooDesignsCopy = Record<TattooDesignsField, CopyText> & {
  designsProcessSteps: TattooCopyStep[];
};

export type TattooDesignsLoader = () => Promise<TattooDesignsCopyDoc | null>;

export function toTattooDesignsCopy(
  doc: TattooDesignsCopyDoc | null | undefined,
): TattooDesignsCopy | null {
  if (!doc) return null;
  return {
    ...pickText(doc, TATTOO_DESIGNS_FIELDS),
    designsProcessSteps: steps(doc.designsProcessSteps),
  };
}

async function loadDesigns(): Promise<TattooDesignsCopyDoc | null> {
  const { fetchTattooDesignsCopyDoc } = await import("@/sanity/queries/tattoo-pages");
  return fetchTattooDesignsCopyDoc();
}

export async function getTattooDesignsCopy(
  load: TattooDesignsLoader = loadDesigns,
): Promise<TattooDesignsCopy | null> {
  return loadOrNull(load, toTattooDesignsCopy);
}

// ---------------------------------------------------------------- sobre mí

export const TATTOO_SOBRE_MI_FIELDS = [
  "aboutImageLabel",
  "aboutEyebrow",
  "aboutTitle",
  "aboutTitleEm",
  "aboutPlaceEyebrow",
  "aboutPlaceTitle",
  "aboutPlaceText",
  "aboutScheduleEyebrow",
  "aboutScheduleTitle",
  "aboutScheduleText",
  "aboutContactEyebrow",
  "aboutContactTitle",
  "aboutContactText",
  "aboutPhilosophyEyebrow",
  "aboutPhilosophyQuote",
  "aboutPhilosophyQuoteEm",
  "aboutStylesEyebrow",
  "aboutStylesTitle",
  "aboutStylesTitleEm",
  "aboutStylesText",
  "aboutStylesCta",
  "aboutCtaEyebrow",
  "aboutCtaTitle",
  "aboutCtaTitleEm",
  "aboutCtaLabel",
] as const;

export type TattooSobreMiField = (typeof TATTOO_SOBRE_MI_FIELDS)[number];

export interface TattooSobreMiDoc {
  aboutImage?: { src?: string | null; alt?: string | null } | null;
  aboutStory?: unknown;
  showAboutStory?: boolean | null;
  universeStyles?: (string | null)[] | null;
  [field: string]: unknown;
}

export type TattooSobreMiCopy = Record<TattooSobreMiField, CopyText> & {
  aboutImage: TattooCopyImage | null;
  aboutStory: string[] | undefined;
  universeStyles: string[];
};

export type TattooSobreMiLoader = () => Promise<TattooSobreMiDoc | null>;

export function toTattooSobreMi(doc: TattooSobreMiDoc | null | undefined): TattooSobreMiCopy | null {
  if (!doc) return null;
  const story = toPlainParagraphs(doc.aboutStory);
  const hidden = doc.showAboutStory === false;
  return {
    ...pickText(doc, TATTOO_SOBRE_MI_FIELDS),
    aboutImage: image(doc.aboutImage),
    aboutStory: hidden ? [] : story.length > 0 ? story : undefined,
    universeStyles: list(doc.universeStyles),
  };
}

async function loadSobreMi(): Promise<TattooSobreMiDoc | null> {
  const { fetchTattooSobreMiDoc } = await import("@/sanity/queries/tattoo-pages");
  return fetchTattooSobreMiDoc();
}

export async function getTattooSobreMi(
  load: TattooSobreMiLoader = loadSobreMi,
): Promise<TattooSobreMiCopy | null> {
  return loadOrNull(load, toTattooSobreMi);
}

// ---------------------------------------------------------------- cuidados

export const TATTOO_CUIDADOS_FIELDS = [
  "careEyebrow",
  "careTitle",
  "careTitleEm",
  "careLead",
  "carePrintLabel",
  "carePrintNote",
  "carePrintSmall",
  "careStepsEyebrow",
  "careStepsTitle",
  "careStepsTitleEm",
  "careCaption",
  "careSignalsEyebrow",
  "careSignalsTitle",
  "careSignalsTitleEm",
  "careSignalsNormalTitle",
  "careSignalsAlertTitle",
  "careSignalsAlertText",
  "careAvoidEyebrow",
  "careAvoidTitle",
  "careAvoidTitleEm",
  "careContactTitle",
  "careContactTitleEm",
  "careContactText",
  "careContactCta",
] as const;

export type TattooCuidadosField = (typeof TATTOO_CUIDADOS_FIELDS)[number];

export interface TattooCuidadosDoc {
  careSignalsNormalItems?: (string | null)[] | null;
  [field: string]: unknown;
}

export type TattooCuidadosCopy = Record<TattooCuidadosField, CopyText> & {
  careSignalsNormalItems: string[];
};

export type TattooCuidadosLoader = () => Promise<TattooCuidadosDoc | null>;

export function toTattooCuidados(doc: TattooCuidadosDoc | null | undefined): TattooCuidadosCopy | null {
  if (!doc) return null;
  return {
    ...pickText(doc, TATTOO_CUIDADOS_FIELDS),
    careSignalsNormalItems: list(doc.careSignalsNormalItems),
  };
}

async function loadCuidados(): Promise<TattooCuidadosDoc | null> {
  const { fetchTattooCuidadosDoc } = await import("@/sanity/queries/tattoo-pages");
  return fetchTattooCuidadosDoc();
}

export async function getTattooCuidados(
  load: TattooCuidadosLoader = loadCuidados,
): Promise<TattooCuidadosCopy | null> {
  return loadOrNull(load, toTattooCuidados);
}

// ------------------------------------------------------------------ cotizar

export const TATTOO_COTIZAR_FIELDS = [
  "quoteEyebrow",
  "quoteTitle",
  "quoteTitleEm",
  "quoteLead",
  "quoteAside",
  "quoteAsideEyebrow",
  "quoteAsideTitle",
  "quoteAsideTitleEm",
  "quoteAsideText",
  "quoteAsideLocation",
  "quoteAsideHours",
  "quoteAsideInspiration",
  "quoteProcessEyebrow",
  "quoteProcessTitle",
  "quoteProcessTitleEm",
  "quoteFaqEyebrow",
  "quoteFaqTitle",
  "quoteFaqTitleEm",
] as const;

export type TattooCotizarField = (typeof TATTOO_COTIZAR_FIELDS)[number];

export type TattooCotizarCopyDoc = ScalarDoc;

export type TattooCotizarCopy = Record<TattooCotizarField, CopyText>;

export type TattooCotizarLoader = () => Promise<TattooCotizarCopyDoc | null>;

export function toTattooCotizar(
  doc: TattooCotizarCopyDoc | null | undefined,
): TattooCotizarCopy | null {
  if (!doc) return null;
  return pickText(doc, TATTOO_COTIZAR_FIELDS);
}

async function loadCotizar(): Promise<TattooCotizarCopyDoc | null> {
  const { fetchTattooCotizarDoc } = await import("@/sanity/queries/tattoo-pages");
  return fetchTattooCotizarDoc();
}

export async function getTattooCotizar(
  load: TattooCotizarLoader = loadCotizar,
): Promise<TattooCotizarCopy | null> {
  return loadOrNull(load, toTattooCotizar);
}
