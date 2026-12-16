import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import type { ScenicCopyDoc } from "@/app/_lib/scenic/scenic-copy";

/** Section headings and intros of /escenico, edited in one document. */
export const SCENIC_COPY_QUERY = defineQuery(`*[_type == "scenicCopy" && isPublished == true][0]{
  worksEyebrow, worksNote, worksHeading, worksIntro,
  internationalEyebrow, internationalNoteBefore, internationalNoteAfter, internationalHeading, internationalIntro,
  trajectoryEyebrow, trajectoryHeading, trajectoryIntro, trajectoryExpandLabel,
  contactEyebrow, contactHeading, contactIntro
}`);

export const SCENIC_COPY_TAG = "scenicCopy";

export const SCENIC_COPY_REVALIDATE_SECONDS = 300;

export async function fetchScenicCopyDoc(): Promise<ScenicCopyDoc | null> {
  return client.fetch<ScenicCopyDoc | null>(
    SCENIC_COPY_QUERY,
    {},
    { next: { revalidate: SCENIC_COPY_REVALIDATE_SECONDS, tags: [SCENIC_COPY_TAG] } },
  );
}
