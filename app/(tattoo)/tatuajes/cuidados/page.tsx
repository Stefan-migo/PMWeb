import type { Metadata } from "next";
import { CuidadosPage } from "@/app/_components/tattoo/CuidadosPage";
import { getAftercareGuide } from "@/app/_lib/tattoo/guides-source";

export const metadata: Metadata = {
  title: "Cuidados",
  description: "Cuidados · Pájaro Maca. Arte en la piel, Villarrica, Chile.",
};

export default async function Cuidados() {
  // The guide edited in Sanity wins when published; the approved copy is the fallback.
  const guide = await getAftercareGuide().catch(() => null);

  return (
    <CuidadosPage
      {...(guide ? { stages: guide.stages, avoid: guide.avoid } : {})}
    />
  );
}
