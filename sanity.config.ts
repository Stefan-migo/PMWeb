"use client";

// Imported from the /studio Server Component: as a client module the bundler
// keeps Sanity's browser-only imports (swr and friends) out of the RSC graph.
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

export default defineConfig({
  name: "pajaro-maca-web",
  title: "PajaroMaca",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    templates: (previous) => [
      ...previous.filter(
        (template) => template.id !== "tattoo-portfolio" && template.id !== "tattoo-design",
      ),
      {
        id: "tattoo-portfolio",
        title: "Tatuaje de portafolio",
        schemaType: "tattoo",
        value: { isDesign: false },
      },
      {
        id: "tattoo-design",
        title: "Diseño disponible",
        schemaType: "tattoo",
        value: { isDesign: true },
      },
    ],
  },
});
