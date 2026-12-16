import type { Metadata } from "next";
import { CuidadosPage } from "@/app/_components/tattoo/CuidadosPage";
import { getAftercareGuide } from "@/app/_lib/tattoo/guides-source";
import { getTattooCopy } from "@/app/_lib/tattoo/tattoo-copy";

export const metadata: Metadata = {
  title: "Cuidados",
  description: "Cuidados · Pájaro Maca. Arte en la piel, Villarrica, Chile.",
};

export default async function Cuidados() {
  // The guide edited in Sanity wins when published; the approved copy is the fallback.
  const [guide, copy] = await Promise.all([
    getAftercareGuide().catch(() => null),
    getTattooCopy().catch(() => null),
  ]);

  return (
    <CuidadosPage
      {...(guide ? { stages: guide.stages, avoid: guide.avoid } : {})}
      copy={copy}
    />
  );
}
