import type { Metadata } from "next";
import { getPageContent } from "@/app/_lib/pages/page-content";
import { getScenicWorks } from "@/app/_lib/queries/scenic";
import { getScenicCopy } from "@/app/_lib/scenic/scenic-copy";
import { getScenicSheets } from "@/app/_lib/scenic/scenic-sheets";
import { refreshFeaturedWorks, refreshOtherWorks } from "@/app/_lib/scenic/portfolio";
import { PortfolioEscenico } from "./portfolio-escenico";

export const metadata: Metadata = {
  title: { absolute: "Escénico — Pájaro Maca · Macarena Almeida" },
  description:
    "El cuerpo como territorio de creación. Obras, dirección de arte e interpretación de Macarena Almeida, Pájaro Maca. Villarrica, Chile.",
  openGraph: {
    title: "Escénico — Pájaro Maca · Macarena Almeida",
    description:
      "El cuerpo como territorio de creación. Obras, dirección de arte e interpretación de Macarena Almeida, Pájaro Maca.",
    images: [
      {
        url: "/escenico/assets/materialidad.webp",
        alt: "Una tela translúcida envuelve una silueta sobre un escenario oscuro.",
      },
    ],
  },
};

/** The «Mi mirada» copy edited in Sanity: first paragraph is the lead, the rest are paragraphs. */
function aboutFromPage(sections: Awaited<ReturnType<typeof getPageContent>>) {
  const section = sections?.sections[0];
  if (!section || section.paragraphs.length === 0) return undefined;

  return {
    heading: section.heading || undefined,
    lead: section.paragraphs[0],
    paragraphs: section.paragraphs.slice(1),
    image: section.image,
  };
}

export default async function EscenicoPage() {
  // Both sources are optional: the gallery falls back to its static photos and
  // the about block to its approved copy when Sanity has nothing published.
  const [media, page, copy, sheets] = await Promise.all([
    getScenicWorks().catch(() => []),
    getPageContent("escenico").catch(() => null),
    getScenicCopy().catch(() => null),
    getScenicSheets().catch(() => []),
  ]);

  return (
    <PortfolioEscenico
      media={media}
      about={aboutFromPage(page)}
      copy={copy}
      featured={refreshFeaturedWorks(sheets)}
      other={refreshOtherWorks(sheets)}
    />
  );
}
