export type ScenicWork = {
  id: number | string;
  title: string;
  slug: string;
  description: string | null;
  media_kind: "image" | "video";
  media_key: string;
  media_url: string;
  poster_url: string | null;
  thumbnail_path: string | null;
  sort_order: number;
  is_featured: boolean;
  is_published: boolean;
  year: number | null;
  project_label: string | null;
  created_at?: string;
};

/** Scenic work document shape returned by the GROQ query in `sanity/queries/scenic.ts`. */
export interface ScenicWorkDoc {
  id?: string | null;
  title?: string | null;
  slug?: string | null;
  description?: string | null;
  projectLabel?: string | null;
  year?: number | null;
  src?: string | null;
  alt?: string | null;
  videoUrl?: string | null;
  posterUrl?: string | null;
  kind?: string | null;
  yearLabel?: string | null;
  entity?: string | null;
  place?: string | null;
  credits?: Array<{ role?: string | null; person?: string | null }> | null;
  macarenaRoles?: (string | null)[] | null;
  duration?: string | null;
  premiered?: boolean | null;
  artDirectionNote?: string | null;
  cast?: (string | null)[] | null;
}

export type ScenicDocsLoader = () => Promise<ScenicWorkDoc[]>;

/** Maps Sanity scenic works to the media items the scenic gallery appends. */
export function toScenicWorks(docs: ScenicWorkDoc[]): ScenicWork[] {
  return (docs ?? [])
    .map((doc, index) => {
      const title = doc.title?.trim() || "Sin título";
      const isVideo = typeof doc.videoUrl === "string" && doc.videoUrl.length > 0;
      const mediaUrl = isVideo ? (doc.videoUrl as string) : (doc.src ?? "");
      const posterUrl = isVideo ? (doc.posterUrl ?? doc.src ?? null) : null;

      return {
        id: doc.id || `scenic-${index + 1}`,
        title,
        slug: doc.slug || `scenic-${index + 1}`,
        description: doc.description ?? null,
        media_kind: isVideo ? ("video" as const) : ("image" as const),
        media_key: "",
        media_url: mediaUrl,
        poster_url: posterUrl,
        thumbnail_path: doc.src ?? posterUrl ?? null,
        sort_order: index,
        is_featured: false,
        is_published: true,
        year: typeof doc.year === "number" ? doc.year : null,
        project_label: doc.projectLabel ?? null,
      };
    })
    .filter((work) => work.media_url.length > 0);
}

async function loadFromSanity(): Promise<ScenicWorkDoc[]> {
  const { fetchScenicWorkDocs } = await import("@/sanity/queries/scenic");
  return fetchScenicWorkDocs();
}

/** Optional scenic media published from the CMS; an empty list keeps the static gallery. */
export async function getScenicWorks(load: ScenicDocsLoader = loadFromSanity): Promise<ScenicWork[]> {
  try {
    return toScenicWorks(await load());
  } catch {
    return [];
  }
}
