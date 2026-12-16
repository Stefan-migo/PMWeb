import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import { TATTOO_COPY_FIELDS, type TattooCopyDoc } from "@/app/_lib/tattoo/tattoo-copy";

const scalarFields = TATTOO_COPY_FIELDS.join(", ");

/** Copy and images of the Tatuajes section, edited in one document. */
export const TATTOO_COPY_QUERY = defineQuery(`*[_type == "tattooCopy" && isPublished == true][0]{
  ${scalarFields},
  heroImages[]{ "src": asset->url, "alt": alt },
  landingQuoteSteps[]{ title, text },
  landingCarePoints,
  designsProcessSteps[]{ title, text },
  "aboutImage": select(defined(aboutImage.asset) => { "src": aboutImage.asset->url, "alt": aboutImage.alt }),
  universeStyles,
  careSignalsNormalItems
}`);

export const TATTOO_COPY_TAG = "tattooCopy";

export const TATTOO_COPY_REVALIDATE_SECONDS = 300;

export async function fetchTattooCopyDoc(): Promise<TattooCopyDoc | null> {
  return client.fetch<TattooCopyDoc | null>(
    TATTOO_COPY_QUERY,
    {},
    { next: { revalidate: TATTOO_COPY_REVALIDATE_SECONDS, tags: [TATTOO_COPY_TAG] } },
  );
}
