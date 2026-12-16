import type { Metadata } from "next";
import { DisenosPage } from "@/app/_components/tattoo/DisenosPage";
import { getAvailableDesigns } from "@/app/_lib/queries/tattoos";
import { getTattooDesignsCopy } from "@/app/_lib/tattoo/tattoo-copy";

export const metadata: Metadata = {
  title: "Diseños disponibles",
  description: "Diseños disponibles · Pájaro Maca. Arte en la piel, Villarrica, Chile.",
};

export default async function DisenosDisponiblesPage() {
  const [designs, copy] = await Promise.all([
    getAvailableDesigns(),
    getTattooDesignsCopy().catch(() => null),
  ]);
  return <DisenosPage designs={designs} copy={copy} />;
}
