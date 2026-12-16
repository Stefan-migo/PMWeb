/**
 * Editable copy and images for the Tatuajes section.
 *
 * Lives in one Sanity document (`tattooCopy`); when it is missing, unpublished
 * or Sanity is unreachable every page falls back to its approved static copy.
 */

export interface TattooCopyStep {
  title: string;
  text: string;
}

export interface TattooCopyImage {
  src: string;
  alt: string;
}

export interface TattooCopyDoc {
  heroImages?: Array<{ src?: string | null; alt?: string | null } | null> | null;
  landingQuoteSteps?: Array<Partial<Record<keyof TattooCopyStep, string | null>> | null> | null;
  landingCarePoints?: (string | null)[] | null;
  designsProcessSteps?: Array<Partial<Record<keyof TattooCopyStep, string | null>> | null> | null;
  aboutImage?: { src?: string | null; alt?: string | null } | null;
  universeStyles?: (string | null)[] | null;
  careSignalsNormalItems?: (string | null)[] | null;
  [field: string]: unknown;
}

export const TATTOO_COPY_FIELDS = [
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

export type TattooCopyField = (typeof TATTOO_COPY_FIELDS)[number];

export type TattooCopy = Record<TattooCopyField, string> & {
  heroImages: TattooCopyImage[];
  landingQuoteSteps: TattooCopyStep[];
  landingCarePoints: string[];
  designsProcessSteps: TattooCopyStep[];
  aboutImage: TattooCopyImage | null;
  universeStyles: string[];
  careSignalsNormalItems: string[];
};

export type TattooCopyLoader = () => Promise<TattooCopyDoc | null>;

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

const list = (value: unknown): string[] =>
  (Array.isArray(value) ? value : []).map(text).filter((item) => item.length > 0);

const steps = (value: unknown): TattooCopyStep[] =>
  (Array.isArray(value) ? value : [])
    .map((item) => ({
      title: text((item as Record<string, unknown>)?.title),
      text: text((item as Record<string, unknown>)?.text),
    }))
    .filter((step) => step.title.length > 0 && step.text.length > 0);

const image = (value: unknown): TattooCopyImage | null => {
  const candidate = value as { src?: unknown; alt?: unknown } | null | undefined;
  const src = text(candidate?.src);
  if (!src) return null;
  return { src, alt: text(candidate?.alt) };
};

export function toTattooCopy(doc: TattooCopyDoc | null | undefined): TattooCopy | null {
  if (!doc) return null;

  const copy = Object.fromEntries(
    TATTOO_COPY_FIELDS.map((field) => [field, text(doc[field])]),
  ) as Record<TattooCopyField, string>;

  const heroImages = (Array.isArray(doc.heroImages) ? doc.heroImages : [])
    .map((item) => image(item))
    .filter((item): item is TattooCopyImage => item !== null);

  return {
    ...copy,
    heroImages,
    landingQuoteSteps: steps(doc.landingQuoteSteps),
    landingCarePoints: list(doc.landingCarePoints),
    designsProcessSteps: steps(doc.designsProcessSteps),
    aboutImage: image(doc.aboutImage),
    universeStyles: list(doc.universeStyles),
    careSignalsNormalItems: list(doc.careSignalsNormalItems),
  };
}

async function loadFromSanity(): Promise<TattooCopyDoc | null> {
  const { fetchTattooCopyDoc } = await import("@/sanity/queries/tattoo-copy");
  return fetchTattooCopyDoc();
}

export async function getTattooCopy(
  load: TattooCopyLoader = loadFromSanity,
): Promise<TattooCopy | null> {
  try {
    return toTattooCopy(await load());
  } catch {
    return null;
  }
}
