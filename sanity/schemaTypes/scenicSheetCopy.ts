import type { SchemaTypeDefinition } from "sanity";
import { copyField, required, withCopyToggles } from "./helpers";

export const scenicSheetCopy: SchemaTypeDefinition = {
  name: "scenicSheetCopy",
  title: "Textos de la ficha de obra",
  type: "document",
  fields: withCopyToggles([
    { name: "title", title: "Nombre interno", type: "string", initialValue: "Ficha de obra · textos", validation: required },
    copyField("backLabel", "Enlace para volver", "string"),
    copyField("kindObra", "Tipo · Obra", "string"),
    copyField("kindVideoclip", "Tipo · Videoclip", "string"),
    copyField("kindEspacio", "Tipo · Espacio", "string"),
    copyField("premieredLabel", "Etiqueta de estreno", "string"),
    copyField("aboutHeading", "Título · sobre la obra", "string"),
    copyField("artDirectionHeading", "Título · reseña de dirección de arte", "string"),
    copyField("castHeading", "Título · creadores intérpretes", "string"),
    copyField("techHeading", "Título · ficha técnica", "string"),
    { name: "isPublished", title: "Publicado", type: "boolean", description: "Si está desactivado, el sitio usa los textos originales.", initialValue: true },
  ]),
  preview: { select: { title: "title" } },
};
