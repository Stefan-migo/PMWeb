import type { SchemaTypeDefinition } from "sanity";
import { copyField, required, withCopyToggles } from "./helpers";

export const tattooPortfolioCopy: SchemaTypeDefinition = {
  name: "tattooPortfolioCopy",
  title: "Textos e imágenes del portafolio",
  type: "document",
  fieldsets: [
    { name: "intro", title: "Encabezado", options: { collapsible: true } },
    { name: "gallery", title: "Galería y cierre", options: { collapsible: true } },
  ],
  fields: withCopyToggles([
    { name: "title", title: "Nombre interno", type: "string", initialValue: "Portafolio · textos", validation: required },
    copyField("portfolioEyebrow", "Antetítulo", "string", "intro"),
    copyField("portfolioTitle", "Título", "string", "intro"),
    copyField("portfolioTitleEm", "Énfasis en cursiva", "string", "intro"),
    copyField("portfolioLead", "Bajada", "text", "intro"),
    copyField("portfolioAside", "Texto al lado (una línea por renglón)", "text", "intro"),
    copyField("portfolioEndCaption", "Pie de galería", "string", "gallery"),
    copyField("portfolioIgCta", "Enlace a Instagram", "string", "gallery"),
    copyField("portfolioCtaEyebrow", "CTA · antetítulo", "string", "gallery"),
    copyField("portfolioCtaTitle", "CTA · título", "string", "gallery"),
    copyField("portfolioCtaTitleEm", "CTA · énfasis en cursiva", "string", "gallery"),
    copyField("portfolioCtaLabel", "CTA · botón", "string", "gallery"),
    { name: "isPublished", title: "Publicado", type: "boolean", description: "Si está desactivado, el sitio usa los textos originales.", initialValue: true },
  ]),
  preview: { select: { title: "title" } },
};
