import type { SchemaTypeDefinition } from "sanity";
import { copyField, required, withCopyToggles } from "./helpers";

export const arteWorkDetailCopy: SchemaTypeDefinition = {
  name: "arteWorkDetailCopy",
  title: "Textos del detalle de obra",
  type: "document",
  fields: withCopyToggles([
    { name: "title", title: "Nombre interno", type: "string", initialValue: "Detalle de obra · textos", validation: required },
    copyField("backLabel", "Enlace para volver", "string"),
    copyField("notFoundTitle", "Título si no se encuentra", "string"),
    copyField("notFoundBackLabel", "Enlace de regreso si no se encuentra", "string"),
    copyField("relatedHeading", "Título de obras relacionadas", "string"),
    { name: "isPublished", title: "Publicado", type: "boolean", description: "Si está desactivado, el sitio usa los textos originales.", initialValue: true },
  ]),
  preview: { select: { title: "title" } },
};
