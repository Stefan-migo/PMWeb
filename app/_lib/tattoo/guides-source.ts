/**
 * Editable aftercare guide and quoting guide.
 *
 * Each lives in its own Sanity document; when the document is missing,
 * unpublished or Sanity is unreachable the pages keep their approved copy.
 */

export interface AftercareStage {
  tab: string;
  title: string;
  text: string;
}

export interface AftercareGuide {
  stages: AftercareStage[];
  avoid: string[];
}

export interface AftercareGuideDoc {
  stages?: Array<Partial<Record<keyof AftercareStage, string | null>>> | null;
  avoid?: (string | null)[] | null;
}

export type AftercareLoader = () => Promise<AftercareGuideDoc | null>;

export interface QuoteStep {
  title: string;
  text: string;
}

export interface QuoteFaq {
  question: string;
  answer: string;
}

export interface QuoteGuide {
  steps: QuoteStep[];
  faqs: QuoteFaq[];
}

export interface QuoteGuideDoc {
  steps?: Array<Partial<Record<keyof QuoteStep, string | null>>> | null;
  faqs?: Array<Partial<Record<keyof QuoteFaq, string | null>>> | null;
}

export type QuoteLoader = () => Promise<QuoteGuideDoc | null>;

const text = (value: string | null | undefined): string =>
  typeof value === "string" ? value.trim() : "";

export function toAftercareGuide(doc: AftercareGuideDoc | null | undefined): AftercareGuide | null {
  const stages = (doc?.stages ?? [])
    .map((stage) => ({ tab: text(stage?.tab), title: text(stage?.title), text: text(stage?.text) }))
    .filter((stage) => stage.tab.length > 0 && stage.title.length > 0 && stage.text.length > 0);

  if (stages.length === 0) return null;

  const avoid = (doc?.avoid ?? []).map(text).filter((item) => item.length > 0);

  return { stages, avoid };
}

export function toQuoteGuide(doc: QuoteGuideDoc | null | undefined): QuoteGuide | null {
  const steps = (doc?.steps ?? [])
    .map((step) => ({ title: text(step?.title), text: text(step?.text) }))
    .filter((step) => step.title.length > 0 && step.text.length > 0);

  if (steps.length === 0) return null;

  const faqs = (doc?.faqs ?? [])
    .map((faq) => ({ question: text(faq?.question), answer: text(faq?.answer) }))
    .filter((faq) => faq.question.length > 0 && faq.answer.length > 0);

  return { steps, faqs };
}

async function loadAftercareFromSanity(): Promise<AftercareGuideDoc | null> {
  const { fetchAftercareGuideDoc } = await import("@/sanity/queries/guides");
  return fetchAftercareGuideDoc();
}

async function loadQuoteFromSanity(): Promise<QuoteGuideDoc | null> {
  const { fetchQuoteGuideDoc } = await import("@/sanity/queries/guides");
  return fetchQuoteGuideDoc();
}

export async function getAftercareGuide(
  load: AftercareLoader = loadAftercareFromSanity,
): Promise<AftercareGuide | null> {
  try {
    return toAftercareGuide(await load());
  } catch {
    return null;
  }
}

export async function getQuoteGuide(
  load: QuoteLoader = loadQuoteFromSanity,
): Promise<QuoteGuide | null> {
  try {
    return toQuoteGuide(await load());
  } catch {
    return null;
  }
}
