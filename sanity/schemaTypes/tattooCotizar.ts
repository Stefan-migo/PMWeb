import type { SchemaTypeDefinition } from "sanity";
import { copyField, required, withCopyToggles } from "./helpers";

export const tattooCotizar: SchemaTypeDefinition = {
  name: "tattooCotizar",
  title: "Textos e imágenes de cómo cotizar",
  type: "document",
  fieldsets: [
    { name: "intro", title: "Encabezado", options: { collapsible: true } },
    { name: "aside", title: "Aside y proceso", options: { collapsible: true } },
    { name: "faq", title: "Preguntas frecuentes", options: { collapsible: true } },
  ],
  fields: withCopyToggles([
    { name: "title", title: "Nombre interno", type: "string", initialValue: "Cómo cotizar · textos", validation: required },
    copyField("quoteEyebrow", "Antetítulo", "string", "intro"),
    copyField("quoteTitle", "Título", "string", "intro"),
    copyField("quoteTitleEm", "Énfasis en cursiva", "string", "intro"),
    copyField("quoteLead", "Bajada", "text", "intro"),
    copyField("quoteAside", "Texto al lado", "text", "intro"),
    copyField("quoteAsideEyebrow", "Aside · antetítulo", "string", "aside"),
    copyField("quoteAsideTitle", "Aside · título", "string", "aside"),
    copyField("quoteAsideTitleEm", "Aside · énfasis en cursiva", "string", "aside"),
    copyField("quoteAsideText", "Aside · texto", "text", "aside"),
    copyField("quoteAsideLocation", "Aside · ubicación", "string", "aside"),
    copyField("quoteAsideHours", "Aside · horario", "string", "aside"),
    copyField("quoteAsideInspiration", "Aside · enlace", "string", "aside"),
    copyField("quoteProcessEyebrow", "Proceso · antetítulo", "string", "aside"),
    copyField("quoteProcessTitle", "Proceso · título", "string", "aside"),
    copyField("quoteProcessTitleEm", "Proceso · énfasis en cursiva", "string", "aside"),
    copyField("quoteFaqEyebrow", "FAQ · antetítulo", "string", "faq"),
    copyField("quoteFaqTitle", "FAQ · título", "string", "faq"),
    copyField("quoteFaqTitleEm", "FAQ · énfasis en cursiva", "string", "faq"),
    { name: "isPublished", title: "Publicado", type: "boolean", description: "Si está desactivado, el sitio usa los textos originales.", initialValue: true },
  ]),
  preview: { select: { title: "title" } },
};
