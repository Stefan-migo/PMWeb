import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import type { ScenicLandingDoc } from "@/app/_lib/scenic/scenic-landing";
import type { ScenicSheetCopyDoc } from "@/app/_lib/scenic/scenic-sheet-copy";

/** Landing page (/escenico): hero, section copy, photos, stages, timeline and contact. */
export const SCENIC_LANDING_QUERY = defineQuery(`*[_type == "scenicLanding" && isPublished == true][0]{
  heroImages[]{ "src": asset->url, "alt": alt, title },
  heroAuthor, heroDiscipline, heroExploreLabel,
  worksEyebrow, worksNote, worksHeading, worksIntro, worksOtherLabel, worksExploreLabel,
  aboutEyebrow, aboutHeading, aboutBody, aboutQuote, aboutLinkLabel, aboutImageCaption,
  "aboutImage": select(defined(aboutImage.asset) => { "src": aboutImage.asset->url, "alt": aboutImage.alt }),
  internationalEyebrow, internationalNoteBefore, internationalNoteAfter, internationalHeading, internationalIntro,
  internationalStages[]{ name, detail, place, role, "image": select(defined(image.asset) => { "src": image.asset->url, "alt": image.alt }) },
  galleryHeading, galleryIntro, galleryHint, galleryCounterLabel,
  galleryImages[]{ "src": asset->url, "alt": alt },
  trajectoryEyebrow, trajectoryHeading, trajectoryIntro, trajectoryExpandLabel, trajectoryDownloadLabel,
  mainTimeline[]{ period, title, detail },
  fullTimeline[]{ period, title, detail },
  contactEyebrow, contactHeading, contactIntro, contactEmail, contactCity,
  contactInstagramLabel, contactInstagramDetail, contactInstagramUrl,
  contactPhoneLabel, contactPhoneDetail, contactPhoneUrl,
  contactPortfolioLabel, contactPortfolioDetail
}`);

/** Shared labels of the work sheet (/escenico/[slug]). */
export const SCENIC_SHEET_COPY_QUERY = defineQuery(`*[_type == "scenicSheetCopy" && isPublished == true][0]{
  backLabel, kindObra, kindVideoclip, kindEspacio, premieredLabel,
  aboutHeading, artDirectionHeading, castHeading, techHeading
}`);

export const SCENIC_LANDING_TAG = "scenicLanding";
export const SCENIC_SHEET_COPY_TAG = "scenicSheetCopy";

const options = (tag: string) => ({ next: { revalidate: 300, tags: [tag] } });

export async function fetchScenicLandingDoc(): Promise<ScenicLandingDoc | null> {
  return client.fetch<ScenicLandingDoc | null>(SCENIC_LANDING_QUERY, {}, options(SCENIC_LANDING_TAG));
}

export async function fetchScenicSheetCopyDoc(): Promise<ScenicSheetCopyDoc | null> {
  return client.fetch<ScenicSheetCopyDoc | null>(SCENIC_SHEET_COPY_QUERY, {}, options(SCENIC_SHEET_COPY_TAG));
}
