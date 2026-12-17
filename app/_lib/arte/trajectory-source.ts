import type { TrajectoryEntry, TrajectoryShow } from "./trajectory";
import { readCopyText, type CopyText } from "@/app/_lib/content/copy-value";

/** Shape returned by the GROQ query in `sanity/queries/guides.ts`. */
export interface TrajectoryDoc {
  currentShows?: Array<Partial<Record<keyof TrajectoryShow, string | null>>> | null;
  pastShows?: Array<Partial<Record<keyof TrajectoryShow, string | null>>> | null;
  education?: Array<Partial<Record<keyof TrajectoryEntry, string | null>>> | null;
  awards?: Array<Partial<Record<keyof TrajectoryEntry, string | null>>> | null;
  pageEyebrow?: string | null;
  pageTitle?: string | null;
  pageTitleEm?: string | null;
  pageLead?: string | null;
  currentLabel?: string | null;
  showsHeading?: string | null;
  educationHeading?: string | null;
  awardsHeading?: string | null;
  ctaContactLabel?: string | null;
  ctaAboutLabel?: string | null;
}

export interface TrajectoryPageCopy {
  eyebrow: CopyText;
  title: CopyText;
  titleEm: CopyText;
  lead: CopyText;
  currentLabel: CopyText;
  showsHeading: CopyText;
  educationHeading: CopyText;
  awardsHeading: CopyText;
  ctaContactLabel: CopyText;
  ctaAboutLabel: CopyText;
}

export interface TrajectoryData {
  currentShows: TrajectoryShow[];
  pastShows: TrajectoryShow[];
  education: TrajectoryEntry[];
  awards: TrajectoryEntry[];
  page?: TrajectoryPageCopy;
}

export type TrajectoryLoader = () => Promise<TrajectoryDoc | null>;

const text = (value: string | null | undefined): string =>
  typeof value === "string" ? value.trim() : "";

function toShows(
  rows: Array<Partial<Record<keyof TrajectoryShow, string | null>>> | null | undefined,
  current: boolean,
): TrajectoryShow[] {
  return (rows ?? [])
    .map((row) => ({
      title: text(row?.title),
      venue: text(row?.venue),
      year: text(row?.year),
      ...(text(row?.date) ? { date: text(row?.date) } : {}),
      ...(current ? { current: true } : {}),
    }))
    .filter((show) => show.title.length > 0 && show.venue.length > 0 && show.year.length > 0);
}

function toEntries(
  rows: Array<Partial<Record<keyof TrajectoryEntry, string | null>>> | null | undefined,
): TrajectoryEntry[] {
  return (rows ?? [])
    .map((row) => ({ title: text(row?.title), meta: text(row?.meta) }))
    .filter((entry) => entry.title.length > 0 && entry.meta.length > 0);
}

export function toTrajectory(doc: TrajectoryDoc | null | undefined): TrajectoryData | null {
  if (!doc) return null;

  const data: TrajectoryData = {
    currentShows: toShows(doc.currentShows, true),
    pastShows: toShows(doc.pastShows, false),
    education: toEntries(doc.education),
    awards: toEntries(doc.awards),
    page: {
      eyebrow: readCopyText(doc as Record<string, unknown>, "pageEyebrow"),
      title: readCopyText(doc as Record<string, unknown>, "pageTitle"),
      titleEm: readCopyText(doc as Record<string, unknown>, "pageTitleEm"),
      lead: readCopyText(doc as Record<string, unknown>, "pageLead"),
      currentLabel: readCopyText(doc as Record<string, unknown>, "currentLabel"),
      showsHeading: readCopyText(doc as Record<string, unknown>, "showsHeading"),
      educationHeading: readCopyText(doc as Record<string, unknown>, "educationHeading"),
      awardsHeading: readCopyText(doc as Record<string, unknown>, "awardsHeading"),
      ctaContactLabel: readCopyText(doc as Record<string, unknown>, "ctaContactLabel"),
      ctaAboutLabel: readCopyText(doc as Record<string, unknown>, "ctaAboutLabel"),
    },
  };

  const total =
    data.currentShows.length + data.pastShows.length + data.education.length + data.awards.length;

  return total > 0 ? data : null;
}

async function loadFromSanity(): Promise<TrajectoryDoc | null> {
  const { fetchTrajectoryDoc } = await import("@/sanity/queries/guides");
  return fetchTrajectoryDoc();
}

export async function getTrajectory(
  load: TrajectoryLoader = loadFromSanity,
): Promise<TrajectoryData | null> {
  try {
    return toTrajectory(await load());
  } catch {
    return null;
  }
}
