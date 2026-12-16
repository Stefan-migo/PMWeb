import type { Metadata } from "next";
import { PortafolioPage as PortafolioPageClient } from "@/app/_components/tattoo/PortafolioPage";
import { getPortfolioRecords } from "@/app/_lib/queries/tattoos";
import { getTattooPortfolioCopy } from "@/app/_lib/tattoo/tattoo-copy";

export const metadata: Metadata = {
  title: "Portafolio de Tatuajes",
  description:
    "Cada pieza es única, creada especialmente para cada persona. Un recorrido por historias que encontraron su forma.",
  openGraph: {
    title: "Portafolio · Pájaro Maca",
    description:
      "Cada pieza es única, creada especialmente para cada persona. Un recorrido por historias que encontraron su forma.",
  },
};

export default async function PortafolioPage() {
  const [records, copy] = await Promise.all([
    getPortfolioRecords(),
    getTattooPortfolioCopy().catch(() => null),
  ]);
  return <PortafolioPageClient records={records} copy={copy} />;
}
