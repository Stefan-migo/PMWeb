import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import type { TattooDoc } from "@/app/_lib/queries/tattoos";

/** Published tattoos in portfolio order; images resolve to the Sanity CDN. */
export const TATTOOS_QUERY = defineQuery(`*[_type == "tattoo" && isPublished == true] | order(sortOrder asc, title asc) {
  "id": _id,
  title,
  "slug": slug.current,
  description,
  style,
  "tags": tags[],
  isDesign,
  availability,
  size,
  "src": image.asset->url,
  "alt": image.alt
}`);

/** Edits show up within five minutes; the revalidation webhook can do it sooner. */
export const TATTOO_REVALIDATE_SECONDS = 300;

export const TATTOO_TAG = "tattoo";

export async function fetchTattooDocs(): Promise<TattooDoc[]> {
  return client.fetch<TattooDoc[]>(
    TATTOOS_QUERY,
    {},
    { next: { revalidate: TATTOO_REVALIDATE_SECONDS, tags: [TATTOO_TAG] } },
  );
}
