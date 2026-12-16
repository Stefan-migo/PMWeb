/**
 * Shared labels of the scenic work sheet (/escenico/[slug]).
 *
 * Lives in one Sanity document (`scenicSheetCopy`); the approved labels are
 * the fallback when it is missing, unpublished or Sanity fails.
 */

export interface ScenicSheetCopyDoc {
  backLabel?: string | null;
  kindObra?: string | null;
  kindVideoclip?: string | null;
  kindEspacio?: string | null;
  premieredLabel?: string | null;
  aboutHeading?: string | null;
  artDirectionHeading?: string | null;
  castHeading?: string | null;
  techHeading?: string | null;
}

export interface ScenicSheetCopy {
  backLabel: string;
  kindObra: string;
  kindVideoclip: string;
  kindEspacio: string;
  premieredLabel: string;
  aboutHeading: string;
  artDirectionHeading: string;
  castHeading: string;
  techHeading: string;
}

export type ScenicSheetCopyLoader = () => Promise<ScenicSheetCopyDoc | null>;

const text = (value: string | null | undefined): string => (typeof value === "string" ? value.trim() : "");

export function toScenicSheetCopy(doc: ScenicSheetCopyDoc | null | undefined): ScenicSheetCopy | null {
  if (!doc) return null;
  return {
    backLabel: text(doc.backLabel),
    kindObra: text(doc.kindObra),
    kindVideoclip: text(doc.kindVideoclip),
    kindEspacio: text(doc.kindEspacio),
    premieredLabel: text(doc.premieredLabel),
    aboutHeading: text(doc.aboutHeading),
    artDirectionHeading: text(doc.artDirectionHeading),
    castHeading: text(doc.castHeading),
    techHeading: text(doc.techHeading),
  };
}

async function loadFromSanity(): Promise<ScenicSheetCopyDoc | null> {
  const { fetchScenicSheetCopyDoc } = await import("@/sanity/queries/scenic-pages");
  return fetchScenicSheetCopyDoc();
}

export async function getScenicSheetCopy(
  load: ScenicSheetCopyLoader = loadFromSanity,
): Promise<ScenicSheetCopy | null> {
  try {
    return toScenicSheetCopy(await load());
  } catch {
    return null;
  }
}
