import type { Metadata } from "next";
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export const dynamic = "force-static";
export { viewport } from "next-sanity/studio";

// The Studio is a private editing surface: never offer it to search engines.
export const metadata: Metadata = {
  title: "Estudio",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return <NextStudio config={config} />;
}
