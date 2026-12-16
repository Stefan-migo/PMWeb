import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import type { ArteWorkDoc } from "@/app/_lib/arte/arte-source";

/** Published artworks in gallery order; images resolve to the Sanity CDN. */
export const ARTWORKS_QUERY = defineQuery(`*[_type == "artwork" && isPublished == true] | order(sortOrder asc, title asc) {
  title,
  "slug": slug.current,
  category,
  medium,
  year,
  description,
  "src": image.asset->url,
  "alt": image.alt,
  "width": image.asset->metadata.dimensions.width,
  "height": image.asset->metadata.dimensions.height
}`);

/** Gallery edits show up within five minutes; the revalidation webhook can do it sooner. */
export const ARTE_REVALIDATE_SECONDS = 300;

export const ARTWORK_TAG = "artwork";

export async function fetchArteWorkDocs(): Promise<ArteWorkDoc[]> {
  return client.fetch<ArteWorkDoc[]>(
    ARTWORKS_QUERY,
    {},
    { next: { revalidate: ARTE_REVALIDATE_SECONDS, tags: [ARTWORK_TAG] } },
  );
}
