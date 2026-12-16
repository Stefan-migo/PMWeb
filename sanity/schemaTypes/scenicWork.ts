import type { Rule, SchemaTypeDefinition } from "sanity";

const required = (rule: Rule) => rule.required();

export const scenicWork: SchemaTypeDefinition = {
  name: "scenicWork",
  title: "Obra escénica",
  type: "document",
  fields: [
    { name: "title", title: "Título", type: "string", validation: required },
    {
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: required,
    },
    {
      name: "image",
      title: "Imagen",
      type: "image",
      options: { hotspot: true },
      description: "Fotografía o afiche. Si subís también un video, el video se muestra primero.",
      fields: [
        {
          name: "alt",
          title: "Texto alternativo",
          type: "string",
          description: "Describí la obra en una frase para lectores de pantalla.",
        },
      ],
    },
    {
      name: "video",
      title: "Video",
      type: "file",
      options: { accept: "video/*" },
    },
    {
      name: "poster",
      title: "Portada del video",
      type: "image",
      options: { hotspot: true },
      description: "Imagen fija que se ve antes de reproducir el video.",
    },
    { name: "description", title: "Descripción", type: "text", rows: 4 },
    { name: "projectLabel", title: "Proyecto o dirección", type: "string" },
    {
      name: "year",
      title: "Año",
      type: "number",
      validation: (rule) => rule.integer().min(1900).max(2100),
    },
    {
      name: "sortOrder",
      title: "Orden en la galería",
      type: "number",
      description: "Menor primero.",
      initialValue: 0,
      validation: (rule) => rule.integer().min(0),
    },
    {
      name: "isPublished",
      title: "Publicada",
      type: "boolean",
      description: "Si está desactivada, la obra no aparece en el sitio.",
      initialValue: true,
    },
  ],
  orderings: [
    {
      title: "Orden de la galería",
      name: "gallery",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
  ],
  preview: { select: { title: "title", subtitle: "projectLabel", media: "image" } },
};
