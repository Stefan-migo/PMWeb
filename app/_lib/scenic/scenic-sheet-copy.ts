/**
 * Shared labels of the scenic work sheet (/escenico/[slug]).
 *
 * Lives in one Sanity document (`scenicSheetCopy`); the approved labels are
 * the fallback when it is missing, unpublished or Sanity fails.
 */

import { readCopyText, type CopyText } from "@/app/_lib/content/copy-value";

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
  backLabel: CopyText;
  kindObra: CopyText;
  kindVideoclip: CopyText;
  kindEspacio: CopyText;
  premieredLabel: CopyText;
  aboutHeading: CopyText;
  artDirectionHeading: CopyText;
  castHeading: CopyText;
  techHeading: CopyText;
}

export type ScenicSheetCopyLoader = () => Promise<ScenicSheetCopyDoc | null>;


export function toScenicSheetCopy(doc: ScenicSheetCopyDoc | null | undefined): ScenicSheetCopy | null {
  if (!doc) return null;
  const src = doc as Record<string, unknown>;
  return {
    backLabel: readCopyText(src, "backLabel"),
    kindObra: readCopyText(src, "kindObra"),
    kindVideoclip: readCopyText(src, "kindVideoclip"),
    kindEspacio: readCopyText(src, "kindEspacio"),
    premieredLabel: readCopyText(src, "premieredLabel"),
    aboutHeading: readCopyText(src, "aboutHeading"),
    artDirectionHeading: readCopyText(src, "artDirectionHeading"),
    castHeading: readCopyText(src, "castHeading"),
    techHeading: readCopyText(src, "techHeading"),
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
