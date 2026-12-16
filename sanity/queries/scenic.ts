import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import type { ScenicWorkDoc } from "@/app/_lib/queries/scenic";

/** Published scenic works in gallery order; media resolves to the Sanity CDN. */
export const SCENIC_WORKS_QUERY = defineQuery(`*[_type == "scenicWork" && isPublished == true] | order(sortOrder asc, title asc) {
  "id": _id,
  title,
  "slug": slug.current,
  description,
  projectLabel,
  year,
  kind,
  yearLabel,
  entity,
  place,
  duration,
  premiered,
  artDirectionNote,
  "credits": credits[]{ role, person },
  "macarenaRoles": macarenaRoles[],
  "cast": cast[],
  "src": image.asset->url,
  "alt": image.alt,
  "videoUrl": video.asset->url,
  "posterUrl": poster.asset->url
}`);

export const SCENIC_TAG = "scenicWork";

export const SCENIC_REVALIDATE_SECONDS = 300;

export async function fetchScenicWorkDocs(): Promise<ScenicWorkDoc[]> {
  return client.fetch<ScenicWorkDoc[]>(
    SCENIC_WORKS_QUERY,
    {},
    { next: { revalidate: SCENIC_REVALIDATE_SECONDS, tags: [SCENIC_TAG] } },
  );
}
