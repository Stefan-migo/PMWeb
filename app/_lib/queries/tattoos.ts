import { availableDesigns, portfolioImages, type AvailableDesign, type TattooImage } from "@/app/_lib/tattoo/designs";

export type Tattoo = {
  id: number | string;
  title: string;
  slug: string;
  description?: string | null;
  image_path: string;
  style?: string | null;
  is_featured?: boolean;
  is_available?: boolean | null;
  availability?: string | null;
  /** True when the piece is offered as an available design. */
  is_design?: boolean;
  size?: string | null;
  sort_order: number;
  is_published: boolean;
  /** Descriptors the portfolio filter reads. */
  tags?: string[];
};

/** Tattoo document shape returned by the GROQ query in `sanity/queries/tattoos.ts`. */
export interface TattooDoc {
  id?: string | null;
  title?: string | null;
  slug?: string | null;
  description?: string | null;
  style?: string | null;
  tags?: (string | null)[] | null;
  isDesign?: boolean | null;
  availability?: string | null;
  size?: string | null;
  src?: string | null;
  alt?: string | null;
}

export type TattooDocsLoader = () => Promise<TattooDoc[]>;

export function selectPublishedTattoos<T extends { is_published: boolean; sort_order: number }>(records: T[]) {
  return records.filter((record) => record.is_published).sort((a, b) => a.sort_order - b.sort_order);
}

export async function resolveTattooRecords<T>(
  fetchRecords: () => Promise<{ data: T[] | null; error: unknown }>,
  fallback: T[],
): Promise<T[]> {
  try {
    const result = await fetchRecords();
    return result.error || !result.data?.length ? fallback : result.data;
  } catch {
    return fallback;
  }
}

const localPortfolioRecords: Tattoo[] = portfolioImages.map((image, index) => ({
  id: `local-${index}`,
  title: image.title ?? image.alt,
  slug: `local-${index}`,
  description: null,
  image_path: image.src,
  style: image.style ?? null,
  tags: image.tags,
  sort_order: index,
  is_published: true,
}));

/**
 * Maps Sanity tattoo documents to portfolio records. Documents without an image
 * are skipped so the gallery never renders a broken piece.
 */
export function toTattooRecords(docs: TattooDoc[]): Tattoo[] {
  const usable = (docs ?? []).filter(
    (doc) => typeof doc.src === "string" && doc.src.length > 0,
  );

  return usable.map((doc, index) => {
    const title = doc.title?.trim() || "Sin título";
    const availability = doc.availability === "Reservado" ? "Reservado" : "Disponible";
    const tags = (doc.tags ?? []).filter(
      (tag): tag is string => typeof tag === "string" && tag.trim().length > 0,
    );

    return {
      id: doc.id || `sanity-${index + 1}`,
      title,
      slug: doc.slug || `tattoo-${index + 1}`,
      description: doc.description ?? null,
      image_path: doc.src as string,
      style: doc.style ?? null,
      tags: tags.length > 0 ? tags : undefined,
      is_featured: false,
      is_available: availability === "Disponible",
      availability,
      is_design: doc.isDesign === true,
      size: doc.size ?? null,
      sort_order: index,
      is_published: true,
    };
  });
}

export async function getTattoos(load: TattooDocsLoader = loadFromSanity): Promise<Tattoo[]> {
  const { records } = await loadTattooCollection(load);
  return records;
}

/** Portfolio records keep their style metadata so the gallery can filter by it. */
export async function getPortfolioRecords(load: TattooDocsLoader = loadFromSanity): Promise<Tattoo[]> {
  const { records } = await loadTattooCollection(load);
  return records;
}

export function toPortfolioImages(records: Tattoo[]): TattooImage[] {
  return records.map(({ image_path, title }) => ({ src: image_path, alt: title }));
}

export function toAvailableDesigns(records: Tattoo[]): AvailableDesign[] {
  return records
    .filter(
      (record) =>
        record.is_design !== false &&
        record.is_available !== false &&
        record.availability !== "Reservado",
    )
    .map((record) => ({
      id: String(record.id),
      src: record.image_path,
      alt: record.title,
      name: record.title,
      status: "Disponible",
      detail: record.description || "Pieza adaptable a tu tamaño y ubicación.",
      style: record.style || undefined,
      size: record.size ?? undefined,
    }));
}

export async function getPortfolioImages(load: TattooDocsLoader = loadFromSanity): Promise<TattooImage[]> {
  const records = await getTattoos(load);
  return records.length ? toPortfolioImages(records) : portfolioImages;
}

/**
 * Which source the records came from. Availability is decided by the source, not
 * by sniffing record ids: the local collection is a fallback, not data.
 */
export type TattooSource = "database" | "fallback";

async function loadFromSanity(): Promise<TattooDoc[]> {
  const { fetchTattooDocs } = await import("@/sanity/queries/tattoos");
  return fetchTattooDocs();
}

async function loadTattooCollection(load: TattooDocsLoader = loadFromSanity): Promise<{
  records: Tattoo[];
  source: TattooSource;
}> {
  try {
    const records = toTattooRecords(await load());

    if (records.length === 0) {
      return { records: localPortfolioRecords, source: "fallback" };
    }

    return { records, source: "database" };
  } catch {
    return { records: localPortfolioRecords, source: "fallback" };
  }
}

export function designsForSource(
  records: Tattoo[],
  source: TattooSource,
): AvailableDesign[] {
  return source === "database" ? toAvailableDesigns(records) : availableDesigns;
}

export async function getAvailableDesigns(load: TattooDocsLoader = loadFromSanity): Promise<AvailableDesign[]> {
  const { records, source } = await loadTattooCollection(load);
  return designsForSource(records, source);
}
