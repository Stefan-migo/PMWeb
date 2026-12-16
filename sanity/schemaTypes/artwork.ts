import type { Rule, SchemaTypeDefinition } from "sanity";

/** Public arte categories the gallery filter reads. */
export const arteCategoryOptions = [
  { title: "Cuerpo y naturaleza", value: "Cuerpo y naturaleza" },
  { title: "Fauna", value: "Fauna" },
  { title: "Símbolos", value: "Símbolos" },
];

const required = (rule: Rule) => rule.required();

export const artwork: SchemaTypeDefinition = {
  name: "artwork",
  title: "Obra de arte",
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
      fields: [
        {
          name: "alt",
          title: "Texto alternativo",
          type: "string",
          description: "Describí la obra en una frase para lectores de pantalla.",
          validation: required,
        },
      ],
      validation: required,
    },
    { name: "description", title: "Descripción", type: "text", rows: 4 },
    { name: "medium", title: "Técnica", type: "string" },
    {
      name: "year",
      title: "Año",
      type: "number",
      validation: (rule) => rule.integer().min(1900).max(2100),
    },
    {
      name: "category",
      title: "Categoría",
      type: "string",
      options: { list: arteCategoryOptions },
      validation: required,
    },
    {
      name: "isFeatured",
      title: "Destacada",
      type: "boolean",
      initialValue: false,
    },
    {
      name: "sortOrder",
      title: "Orden en la galería",
      type: "number",
      description: "Menor primero. Las obras con el mismo número se ordenan por título.",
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
  preview: { select: { title: "title", subtitle: "category", media: "image" } },
};
