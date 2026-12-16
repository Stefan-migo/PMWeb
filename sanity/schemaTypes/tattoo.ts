import type { Rule, SchemaTypeDefinition } from "sanity";

const required = (rule: Rule) => rule.required();

export const tattoo: SchemaTypeDefinition = {
  name: "tattoo",
  title: "Tatuaje",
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
          description: "Describí la pieza en una frase para lectores de pantalla.",
          validation: required,
        },
      ],
      validation: required,
    },
    { name: "description", title: "Descripción", type: "text", rows: 4 },
    {
      name: "style",
      title: "Estilo",
      type: "string",
      description: "Estilo o descriptor que usa el filtro del portafolio (por ejemplo Botánico).",
    },
    {
      name: "tags",
      title: "Etiquetas",
      type: "array",
      of: [{ type: "string" }],
      description: "Descriptores para el filtro del portafolio (por ejemplo Línea fina, Color).",
    },
    {
      name: "isDesign",
      title: "Se ofrece como diseño disponible",
      type: "boolean",
      description: "Si está activo, la pieza aparece en /tatuajes/disenos-disponibles.",
      initialValue: false,
    },
    {
      name: "availability",
      title: "Disponibilidad del diseño",
      type: "string",
      options: {
        list: [
          { title: "Disponible", value: "Disponible" },
          { title: "Reservado", value: "Reservado" },
        ],
      },
      initialValue: "Disponible",
    },
    {
      name: "size",
      title: "Tamaño",
      type: "string",
      description: "Por ejemplo Mediana o Grande.",
    },
    {
      name: "isFeatured",
      title: "Destacado",
      type: "boolean",
      initialValue: false,
    },
    {
      name: "sortOrder",
      title: "Orden en el portafolio",
      type: "number",
      description: "Menor primero.",
      initialValue: 0,
      validation: (rule) => rule.integer().min(0),
    },
    {
      name: "isPublished",
      title: "Publicado",
      type: "boolean",
      description: "Si está desactivado, la pieza no aparece en el sitio.",
      initialValue: true,
    },
  ],
  orderings: [
    {
      title: "Orden del portafolio",
      name: "portfolio",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
  ],
  preview: { select: { title: "title", subtitle: "style", media: "image" } },
};
