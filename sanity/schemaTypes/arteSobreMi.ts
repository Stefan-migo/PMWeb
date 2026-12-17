import type { SchemaTypeDefinition } from "sanity";
import { copyField, required, withCopyToggles } from "./helpers";

export const arteSobreMi: SchemaTypeDefinition = {
  name: "arteSobreMi",
  title: "Mi mirada · textos e imágenes",
  type: "document",
  fieldsets: [
    { name: "head", title: "Encabezado", options: { collapsible: true } },
    { name: "story", title: "Artist statement", options: { collapsible: true } },
    { name: "image", title: "Imagen", options: { collapsible: true } },
    { name: "cta", title: "Enlaces", options: { collapsible: true } },
  ],
  fields: withCopyToggles([
    { name: "title", title: "Nombre interno", type: "string", initialValue: "Mi mirada", validation: required },
    copyField("eyebrow", "Antetítulo", "string", "head"),
    copyField("pageTitle", "Título", "string", "head"),
    copyField("pageTitleEm", "Énfasis en cursiva", "string", "head"),
    copyField("pageLead", "Bajada", "text", "head"),
    copyField("statementHeading", "Statement · título", "string", "story"),
    {
      name: "statementBody",
      title: "Statement · párrafos",
      type: "array",
      fieldset: "story",
      description: "Cada párrafo por separado.",
      of: [{ type: "block" }],
    },
    {
      name: "showStatementBody",
      title: "Mostrar · Statement · párrafos",
      type: "boolean",
      fieldset: "story",
      initialValue: true,
      description: "Si está desactivado, los párrafos del statement no se muestran.",
    },
    {
      name: "image",
      title: "Imagen",
      type: "image",
      fieldset: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", title: "Texto alternativo", type: "string" }],
    },
    copyField("instagramLabel", "Instagram · etiqueta", "string", "cta"),
    copyField("instagramUrl", "Instagram · URL", "string", "cta"),
    copyField("ctaPrimaryLabel", "Botón principal", "string", "cta"),
    copyField("ctaSecondaryLabel", "Enlace secundario", "string", "cta"),
    { name: "isPublished", title: "Publicado", type: "boolean", description: "Si está desactivado, el sitio usa los textos e imágenes originales.", initialValue: true },
  ]),
  preview: { select: { title: "title" } },
};
