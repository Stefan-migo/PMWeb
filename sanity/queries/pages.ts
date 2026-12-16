import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import type { PageContentDoc } from "@/app/_lib/pages/page-content";

/** The published page content for one route, with its sections and their image URLs. */
export const PAGE_CONTENT_QUERY = defineQuery(`*[_type == "pageContent" && route == $route && isPublished == true][0] {
  title,
  route,
  sections[]{
    heading,
    body,
    "imageSrc": image.asset->url,
    "imageAlt": image.alt
  }
}`);

export const PAGE_CONTENT_TAG = "pageContent";

export const PAGE_CONTENT_REVALIDATE_SECONDS = 300;

export async function fetchPageContent(route: string): Promise<PageContentDoc | null> {
  return client.fetch<PageContentDoc | null>(
    PAGE_CONTENT_QUERY,
    { route },
    { next: { revalidate: PAGE_CONTENT_REVALIDATE_SECONDS, tags: [PAGE_CONTENT_TAG] } },
  );
}
