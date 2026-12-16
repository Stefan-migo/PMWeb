/**
 * Section copy of /escenico (works, international stages, trajectory, contact).
 *
 * When the document is missing, unpublished or Sanity fails, the page keeps
 * its approved static copy. An empty string also falls back to the static copy.
 */

export interface ScenicCopyDoc {
  worksEyebrow?: string | null;
  worksNote?: string | null;
  worksHeading?: string | null;
  worksIntro?: string | null;
  internationalEyebrow?: string | null;
  internationalNoteBefore?: string | null;
  internationalNoteAfter?: string | null;
  internationalHeading?: string | null;
  internationalIntro?: string | null;
  trajectoryEyebrow?: string | null;
  trajectoryHeading?: string | null;
  trajectoryIntro?: string | null;
  trajectoryExpandLabel?: string | null;
  contactEyebrow?: string | null;
  contactHeading?: string | null;
  contactIntro?: string | null;
}

export interface ScenicCopy {
  works: { eyebrow: string; note: string; heading: string; intro: string };
  international: { eyebrow: string; noteBefore: string; noteAfter: string; heading: string; intro: string };
  trajectory: { eyebrow: string; heading: string; intro: string; expandLabel: string };
  contact: { eyebrow: string; heading: string; intro: string };
}

export type ScenicCopyLoader = () => Promise<ScenicCopyDoc | null>;

const text = (value: string | null | undefined): string =>
  typeof value === "string" ? value.trim() : "";

export function toScenicCopy(doc: ScenicCopyDoc | null | undefined): ScenicCopy | null {
  if (!doc) return null;

  const copy: ScenicCopy = {
    works: {
      eyebrow: text(doc.worksEyebrow),
      note: text(doc.worksNote),
      heading: text(doc.worksHeading),
      intro: text(doc.worksIntro),
    },
    international: {
      eyebrow: text(doc.internationalEyebrow),
      noteBefore: text(doc.internationalNoteBefore),
      noteAfter: text(doc.internationalNoteAfter),
      heading: text(doc.internationalHeading),
      intro: text(doc.internationalIntro),
    },
    trajectory: {
      eyebrow: text(doc.trajectoryEyebrow),
      heading: text(doc.trajectoryHeading),
      intro: text(doc.trajectoryIntro),
      expandLabel: text(doc.trajectoryExpandLabel),
    },
    contact: {
      eyebrow: text(doc.contactEyebrow),
      heading: text(doc.contactHeading),
      intro: text(doc.contactIntro),
    },
  };

  const values = [
    ...Object.values(copy.works),
    ...Object.values(copy.international),
    ...Object.values(copy.trajectory),
    ...Object.values(copy.contact),
  ];

  return values.some((value) => value.length > 0) ? copy : null;
}

async function loadFromSanity(): Promise<ScenicCopyDoc | null> {
  const { fetchScenicCopyDoc } = await import("@/sanity/queries/scenic-copy");
  return fetchScenicCopyDoc();
}

export async function getScenicCopy(
  load: ScenicCopyLoader = loadFromSanity,
): Promise<ScenicCopy | null> {
  try {
    return toScenicCopy(await load());
  } catch {
    return null;
  }
}
