import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { revalidateSecret } from "@/sanity/env";

/** Sanity document types whose fetches are tagged, mapped to their Next cache tag. */
const TAGS_BY_TYPE: Record<string, string> = {
  artwork: "artwork",
  arteLanding: "arteLanding",
  arteGalleryCopy: "arteGalleryCopy",
  arteWorkDetailCopy: "arteWorkDetailCopy",
  arteSobreMi: "arteSobreMi",
  arteTienda: "arteTienda",
  tattoo: "tattoo",
  tattooLanding: "tattooLanding",
  tattooPortfolioCopy: "tattooPortfolioCopy",
  tattooDesignsCopy: "tattooDesignsCopy",
  tattooSobreMi: "tattooSobreMi",
  tattooCuidados: "tattooCuidados",
  tattooCotizar: "tattooCotizar",
  scenicWork: "scenicWork",
  pageContent: "pageContent",
  aftercareGuide: "aftercareGuide",
  quoteGuide: "quoteGuide",
  trajectory: "trajectory",
  scenicLanding: "scenicLanding",
  scenicSheetCopy: "scenicSheetCopy",
};

function sameSecret(candidate: string, expected: string): boolean {
  const left = Buffer.from(candidate);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}

/**
 * Sanity webhook that expires the tagged fetches when the artist publishes.
 *
 * Configure it in sanity.io/manage -> API -> Webhooks with the URL
 * `https://<site>/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>` and the
 * "Update" trigger. Pages also revalidate on a timer, so a missed webhook
 * only delays the change.
 */
export async function POST(request: Request) {
  if (!revalidateSecret) {
    return Response.json(
      { revalidated: false, error: "Revalidation secret is not configured" },
      { status: 503 },
    );
  }

  const provided = new URL(request.url).searchParams.get("secret") ?? "";
  if (!sameSecret(provided, revalidateSecret)) {
    return Response.json(
      { revalidated: false, error: "Invalid secret" },
      { status: 401 },
    );
  }

  let documentType = "";
  try {
    const body = (await request.json()) as { _type?: string };
    documentType = typeof body._type === "string" ? body._type : "";
  } catch {
    return Response.json(
      { revalidated: false, error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  const tag = TAGS_BY_TYPE[documentType];
  if (!tag) {
    return Response.json({ revalidated: false, type: documentType }, { status: 200 });
  }

  revalidateTag(tag, "max");
  return Response.json({ revalidated: true, tag }, { status: 200 });
}
