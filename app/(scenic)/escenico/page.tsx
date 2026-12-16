import type { Metadata } from "next";
import { getScenicWorks } from "@/app/_lib/queries/scenic";
import { getScenicLanding } from "@/app/_lib/scenic/scenic-landing";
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

export default async function EscenicoPage() {
  // Every source is optional: the gallery falls back to its static photos and
  // the page copy to the approved static copy when Sanity has nothing published.
  const [media, copy, sheets] = await Promise.all([
    getScenicWorks().catch(() => []),
    getScenicLanding().catch(() => null),
    getScenicSheets().catch(() => []),
  ]);

  return (
    <PortfolioEscenico
      media={media}
      copy={copy}
      featured={refreshFeaturedWorks(sheets)}
      other={refreshOtherWorks(sheets)}
    />
  );
}
