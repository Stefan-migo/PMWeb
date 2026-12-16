"use client";

// Imported from the /studio Server Component: as a client module the bundler
// keeps Sanity's browser-only imports (swr and friends) out of the RSC graph.
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";

export default defineConfig({
  name: "pajaro-maca-web",
  title: "PajaroMaca",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
