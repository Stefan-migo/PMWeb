import type { SchemaTypeDefinition } from "sanity";
import { copyField, required, withCopyToggles } from "./helpers";

export const arteGalleryCopy: SchemaTypeDefinition = {
  name: "arteGalleryCopy",
  title: "Textos de la galería",
  type: "document",
  fields: withCopyToggles([
    { name: "title", title: "Nombre interno", type: "string", initialValue: "Galería · textos", validation: required },
    copyField("eyebrow", "Antetítulo", "string"),
    copyField("pageTitle", "Título de la página", "string"),
    copyField("pageLead", "Bajada de la página", "text"),
    copyField("emptyLabel", "Mensaje de categoría vacía", "string"),
    copyField("curationNote", "Nota de curaduría", "text"),
    copyField("viewerEyebrow", "Visor · etiqueta superior", "string"),
    copyField("consultLabel", "Visor · botón de consulta", "string"),
    { name: "isPublished", title: "Publicado", type: "boolean", description: "Si está desactivado, el sitio usa los textos originales.", initialValue: true },
  ]),
  preview: { select: { title: "title" } },
};
