import type { Metadata } from "next";
import { CotizarPage } from "@/app/_components/tattoo/CotizarPage";
import { getQuoteGuide } from "@/app/_lib/tattoo/guides-source";
import { getTattooCotizar } from "@/app/_lib/tattoo/tattoo-copy";

export const metadata: Metadata = {
  title: "Cotizar",
  description: "Cotizar · Pájaro Maca. Arte en la piel, Villarrica, Chile.",
};

export default async function Cotizar() {
  // The steps and FAQs edited in Sanity win when published; the approved copy is the fallback.
  const [guide, copy] = await Promise.all([
    getQuoteGuide().catch(() => null),
    getTattooCotizar().catch(() => null),
  ]);

  return (
    <CotizarPage
      {...(guide ? { steps: guide.steps, faqs: guide.faqs } : {})}
      copy={copy}
    />
  );
}
