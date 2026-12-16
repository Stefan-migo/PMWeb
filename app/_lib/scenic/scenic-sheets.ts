import {
  works as staticWorks,
  type ScenicWork,
  type WorkKind,
  type WorkStatus,
} from "./content";
import type { ScenicDocsLoader, ScenicWorkDoc } from "@/app/_lib/queries/scenic";

/**
 * Scenic work sheets (/escenico/[slug]) over the scenicWork documents.
 *
 * The approved static sheet in content.ts is the fallback when the dataset has
 * no sheets or Sanity is unreachable. Editorial rules stay: credits belong to
 * other people, Macarena's own roles live in macarenaRoles, and a premiere is
 * only marked when the source or the artist confirms it.
 */

const KINDS: WorkKind[] = ["obra", "videoclip", "espacio"];

const text = (value: string | null | undefined): string =>
  typeof value === "string" ? value.trim() : "";

const nullable = (value: string | null | undefined): string | null => text(value) || null;

const list = (values: (string | null)[] | null | undefined): string[] =>
  (values ?? []).map(text).filter((item) => item.length > 0);

export function toScenicSheets(docs: ScenicWorkDoc[]): ScenicWork[] {
  return (docs ?? [])
    .map((doc): ScenicWork | null => {
      const slug = text(doc.slug);
      const title = text(doc.title);
      if (slug.length === 0 || title.length === 0) return null;

      const kind: WorkKind = KINDS.find((candidate) => candidate === doc.kind) ?? "obra";
      const status: WorkStatus = doc.premiered === true ? "premiered" : "none";
      const yearLabel =
        text(doc.yearLabel) || (typeof doc.year === "number" ? String(doc.year) : "");
      const credits = (doc.credits ?? [])
        .map((credit) => ({ role: text(credit?.role), person: text(credit?.person) }))
        .filter((credit) => credit.role.length > 0 && credit.person.length > 0);

      return {
        slug,
        title,
        kind,
        yearLabel,
        entity: nullable(doc.entity),
        place: nullable(doc.place),
        credits,
        macarenaRoles: list(doc.macarenaRoles),
        duration: nullable(doc.duration),
        status,
        summary: nullable(doc.description),
        artDirectionNote: nullable(doc.artDirectionNote),
        cast: list(doc.cast),
        sourcePages: [],
        mediaPlaceholder: "",
        media:
          doc.src || doc.posterUrl || doc.videoUrl
            ? {
                image: doc.src ? { src: doc.src, alt: text(doc.alt) || title } : undefined,
                poster: doc.posterUrl ? { src: doc.posterUrl, alt: text(doc.alt) || title } : undefined,
                videoUrl: doc.videoUrl ?? null,
              }
            : null,
      } satisfies ScenicWork;
    })
    .filter((work): work is ScenicWork => work !== null);
}

async function loadFromSanity(): Promise<ScenicWorkDoc[]> {
  const { fetchScenicWorkDocs } = await import("@/sanity/queries/scenic");
  return fetchScenicWorkDocs();
}

/** Sheets edited in Sanity, or the approved static ones when empty or unreachable. */
export async function getScenicSheets(
  load: ScenicDocsLoader = loadFromSanity,
): Promise<ScenicWork[]> {
  try {
    const sheets = toScenicSheets(await load());
    return sheets.length > 0 ? sheets : staticWorks;
  } catch {
    return staticWorks;
  }
}

export async function getScenicSheetBySlug(
  slug: string,
  load: ScenicDocsLoader = loadFromSanity,
): Promise<ScenicWork | null> {
  return (await getScenicSheets(load)).find((work) => work.slug === slug) ?? null;
}
