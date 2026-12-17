import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import { toggleName } from "@/app/_lib/content/copy-value";
import type { ScenicLandingDoc } from "@/app/_lib/scenic/scenic-landing";
import type { ScenicSheetCopyDoc } from "@/app/_lib/scenic/scenic-sheet-copy";

/** Landing page (/escenico): hero, section copy, photos, stages, timeline and contact. */
const withToggles = (names: string[]) => names.flatMap((name) => [name, toggleName(name)]).join(", ");

const SCENIC_LANDING_SCALARS = withToggles([
  "heroAuthor", "heroDiscipline", "heroExploreLabel",
  "worksEyebrow", "worksNote", "worksHeading", "worksIntro", "worksOtherLabel", "worksExploreLabel",
  "aboutEyebrow", "aboutHeading", "aboutQuote", "aboutLinkLabel", "aboutImageCaption",
  "internationalEyebrow", "internationalNoteBefore", "internationalNoteAfter", "internationalHeading", "internationalIntro",
  "galleryHeading", "galleryIntro", "galleryHint", "galleryCounterLabel",
  "trajectoryEyebrow", "trajectoryHeading", "trajectoryIntro", "trajectoryExpandLabel", "trajectoryDownloadLabel",
  "contactEyebrow", "contactHeading", "contactIntro", "contactEmail", "contactCity",
  "contactInstagramLabel", "contactInstagramDetail", "contactInstagramUrl",
  "contactPhoneLabel", "contactPhoneDetail", "contactPhoneUrl",
  "contactPortfolioLabel", "contactPortfolioDetail",
]);

const SCENIC_SHEET_SCALARS = withToggles([
  "backLabel", "kindObra", "kindVideoclip", "kindEspacio", "premieredLabel",
  "aboutHeading", "artDirectionHeading", "castHeading", "techHeading",
]);

export const SCENIC_LANDING_QUERY = defineQuery(`*[_type == "scenicLanding" && isPublished == true][0]{
  heroImages[]{ "src": asset->url, "alt": alt, title },
  ${SCENIC_LANDING_SCALARS},
  aboutBody, showAboutBody,
  "aboutImage": select(defined(aboutImage.asset) => { "src": aboutImage.asset->url, "alt": aboutImage.alt }),
  internationalStages[]{ name, detail, place, role, "image": select(defined(image.asset) => { "src": image.asset->url, "alt": image.alt }) },
  galleryImages[]{ "src": asset->url, "alt": alt },
  mainTimeline[]{ period, title, detail },
  fullTimeline[]{ period, title, detail }
}`);

/** Shared labels of the work sheet (/escenico/[slug]). */
export const SCENIC_SHEET_COPY_QUERY = defineQuery(`*[_type == "scenicSheetCopy" && isPublished == true][0]{
  ${SCENIC_SHEET_SCALARS}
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
