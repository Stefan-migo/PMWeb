/**
 * Editable page copy (route -> sections).
 *
 * The artist edits a pageContent document per route in Sanity Studio. When the
 * document is missing or Sanity is unreachable the loader returns null so the
 * page keeps its approved static copy.
 */

export interface PageSectionDoc {
  heading?: string | null;
  body?: unknown;
  imageSrc?: string | null;
  imageAlt?: string | null;
}

export interface PageContentDoc {
  title?: string | null;
  route?: string | null;
  sections?: PageSectionDoc[] | null;
}

export interface PageSection {
  heading: string;
  paragraphs: string[];
  image: { src: string; alt: string } | null;
}

export interface PageContent {
  title: string;
  route: string;
  sections: PageSection[];
}

export type PageContentLoader = (route: string) => Promise<PageContentDoc | null>;

interface PortableTextSpan {
  text?: unknown;
}

interface PortableTextBlock {
  children?: PortableTextSpan[];
}

/** Flattens portable text blocks into one plain string per paragraph. */
export function toPlainParagraphs(body: unknown): string[] {
  if (!Array.isArray(body)) return [];

  return body
    .map((block) => {
      if (!block || typeof block !== "object") return "";
      const children = (block as PortableTextBlock).children;
      if (!Array.isArray(children)) return "";

      return children
        .map((span) => (typeof span?.text === "string" ? span.text : ""))
        .join("")
        .trim();
    })
    .filter((paragraph) => paragraph.length > 0);
}

export function toPageContent(doc: PageContentDoc | null | undefined): PageContent | null {
  if (!doc || typeof doc.route !== "string" || doc.route.length === 0) return null;

  const sections: PageSection[] = (doc.sections ?? []).map((section) => ({
    heading: section.heading?.trim() ?? "",
    paragraphs: toPlainParagraphs(section.body),
    image:
      typeof section.imageSrc === "string" && section.imageSrc.length > 0
        ? { src: section.imageSrc, alt: section.imageAlt?.trim() || section.heading?.trim() || "" }
        : null,
  }));

  if (sections.length === 0) return null;

  return {
    title: doc.title?.trim() || doc.route,
    route: doc.route,
    sections,
  };
}

async function loadFromSanity(route: string): Promise<PageContentDoc | null> {
  const { fetchPageContent } = await import("@/sanity/queries/pages");
  return fetchPageContent(route);
}

export async function getPageContent(
  route: string,
  load: PageContentLoader = loadFromSanity,
): Promise<PageContent | null> {
  try {
    return toPageContent(await load(route));
  } catch {
    return null;
  }
}
