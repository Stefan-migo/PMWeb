import type { SchemaTypeDefinition } from "sanity";
import { copyField, required, withCopyToggles } from "./helpers";

export const tattooDesignsCopy: SchemaTypeDefinition = {
  name: "tattooDesignsCopy",
  title: "Textos e imágenes de diseños disponibles",
  type: "document",
  fieldsets: [
    { name: "intro", title: "Encabezado", options: { collapsible: true } },
    { name: "process", title: "Proceso y cierre", options: { collapsible: true } },
  ],
  fields: withCopyToggles([
    { name: "title", title: "Nombre interno", type: "string", initialValue: "Diseños disponibles · textos", validation: required },
    copyField("designsEyebrow", "Antetítulo", "string", "intro"),
    copyField("designsTitle", "Título", "string", "intro"),
    copyField("designsTitleEm", "Énfasis en cursiva", "string", "intro"),
    copyField("designsLead", "Bajada", "text", "intro"),
    copyField("designsAsideNote", "Nota del contador", "string", "intro"),
    copyField("designsFootnote", "Nota al pie de la grilla", "string", "intro"),
    copyField("designsProcessEyebrow", "Proceso · antetítulo", "string", "process"),
    copyField("designsProcessTitle", "Proceso · título", "string", "process"),
    copyField("designsProcessTitleEm", "Proceso · énfasis en cursiva", "string", "process"),
    {
      name: "designsProcessSteps",
      title: "Proceso · pasos",
      type: "array",
      fieldset: "process",
      of: [
        {
          name: "designStep",
          title: "Paso",
          type: "object",
          fields: [
            { name: "title", title: "Título", type: "string" },
            { name: "text", title: "Texto", type: "text", rows: 3 },
          ],
          preview: { select: { title: "title" } },
        },
      ],
    },
    copyField("designsCtaEyebrow", "CTA · antetítulo", "string", "process"),
    copyField("designsCtaTitle", "CTA · título", "string", "process"),
    copyField("designsCtaTitleEm", "CTA · énfasis en cursiva", "string", "process"),
    copyField("designsCtaLabel", "CTA · botón", "string", "process"),
    { name: "isPublished", title: "Publicado", type: "boolean", description: "Si está desactivado, el sitio usa los textos originales.", initialValue: true },
  ]),
  preview: { select: { title: "title" } },
};
