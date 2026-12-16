/**
 * Arte content source.
 *
 * The artist edits artworks in Sanity Studio. The approved static catalogue in
 * `./works` stays as the fallback while the dataset is empty or unreachable,
 * so the public pages never break because of the CMS.
 */
import {
  arteCategories,
  arteWorks,
  type ArteCategory,
  type ArteWork,
} from "./works";

/** Artwork document shape returned by the GROQ query in `sanity/queries/arte.ts`. */
export interface ArteWorkDoc {
  title?: string | null;
  slug?: string | null;
  category?: string | null;
  medium?: string | null;
  year?: number | null;
  description?: string | null;
  src?: string | null;
  alt?: string | null;
  width?: number | null;
  height?: number | null;
}

export interface ArteWorkDetail extends ArteWork {
  slug: string;
  description: string;
  medium: string;
  year: number | null;
}

export type ArteDocsLoader = () => Promise<ArteWorkDoc[]>;

const KNOWN_CATEGORIES = arteCategories.filter(
  (category): category is ArteCategory => category !== "Todas",
);

const FALLBACK_CATEGORY: ArteCategory = "Cuerpo y naturaleza";
const FALLBACK_WIDTH = 1600;
const FALLBACK_HEIGHT = 1800;

function categoryOf(value: string | null | undefined): ArteCategory {
  return KNOWN_CATEGORIES.find((category) => category === value) ?? FALLBACK_CATEGORY;
}

function positive(value: number | null | undefined, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0
    ? value
    : fallback;
}

/** Keeps only documents with both an image URL and a slug, so the gallery never renders a broken work. */
function withImage(docs: ArteWorkDoc[]): ArteWorkDoc[] {
  return (docs ?? []).filter(
    (doc) =>
      typeof doc.src === "string" &&
      doc.src.length > 0 &&
      typeof doc.slug === "string" &&
      doc.slug.length > 0,
  );
}

export function toArteWorks(docs: ArteWorkDoc[]): ArteWork[] {
  return withImage(docs).map((doc, index) => {
    const code = String(index + 1).padStart(2, "0");
    const title = doc.title?.trim() || "Sin título";

    return {
      id: index + 1,
      code,
      title,
      category: categoryOf(doc.category),
      alt: doc.alt?.trim() || title,
      src: doc.src as string,
      width: positive(doc.width, FALLBACK_WIDTH),
      height: positive(doc.height, FALLBACK_HEIGHT),
    };
  });
}

export function toArteWorkDetails(docs: ArteWorkDoc[]): ArteWorkDetail[] {
  const usable = withImage(docs);
  const works = toArteWorks(usable);

  return works.map((work, index) => {
    const doc = usable[index];

    return {
      ...work,
      slug: doc.slug as string,
      description: doc.description?.trim() ?? "",
      medium: doc.medium?.trim() ?? "",
      year: typeof doc.year === "number" ? doc.year : null,
    };
  });
}

export function toArteWorkDetail(
  docs: ArteWorkDoc[],
  slug: string,
): ArteWorkDetail | null {
  return toArteWorkDetails(docs).find((work) => work.slug === slug) ?? null;
}

export function toArteWorkSlugs(docs: ArteWorkDoc[]): string[] {
  return withImage(docs).map((doc) => doc.slug as string);
}

async function loadFromSanity(): Promise<ArteWorkDoc[]> {
  const { fetchArteWorkDocs } = await import("@/sanity/queries/arte");
  return fetchArteWorkDocs();
}

/** Published works from Sanity, or the approved static catalogue when empty or unreachable. */
export async function getArteWorks(
  load: ArteDocsLoader = loadFromSanity,
): Promise<ArteWork[]> {
  try {
    const works = toArteWorks(await load());
    return works.length > 0 ? works : arteWorks;
  } catch {
    return arteWorks;
  }
}

export async function getArteWorkDetails(
  load: ArteDocsLoader = loadFromSanity,
): Promise<ArteWorkDetail[]> {
  try {
    return toArteWorkDetails(await load());
  } catch {
    return [];
  }
}

export async function getArteWorkDetail(
  slug: string,
  load: ArteDocsLoader = loadFromSanity,
): Promise<ArteWorkDetail | null> {
  try {
    return toArteWorkDetail(await load(), slug);
  } catch {
    return null;
  }
}

export async function getArteWorkSlugs(
  load: ArteDocsLoader = loadFromSanity,
): Promise<string[]> {
  try {
    return toArteWorkSlugs(await load());
  } catch {
    return [];
  }
}
