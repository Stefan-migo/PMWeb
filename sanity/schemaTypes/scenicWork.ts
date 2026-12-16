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
    { name: "description", title: "Resumen de la obra", type: "text", rows: 6 },
    {
      name: "kind",
      title: "Tipo",
      type: "string",
      options: {
        list: [
          { title: "Obra", value: "obra" },
          { title: "Videoclip", value: "videoclip" },
          { title: "Espacio", value: "espacio" },
        ],
      },
      initialValue: "obra",
    },
    {
      name: "yearLabel",
      title: "Periodo (tal como se escribe)",
      type: "string",
      description: "Por ejemplo: 2025-2026.",
    },
    { name: "entity", title: "Compañía, colectivo o artista", type: "string" },
    { name: "place", title: "Lugar", type: "string" },
    {
      name: "credits",
      title: "Créditos de otras personas",
      type: "array",
      of: [
        {
          type: "object",
          name: "credit",
          fields: [
            { name: "role", title: "Rol", type: "string", validation: required },
            { name: "person", title: "Persona", type: "string", validation: required },
          ],
          preview: { select: { title: "role", subtitle: "person" } },
        },
      ],
    },
    {
      name: "macarenaRoles",
      title: "Roles de Macarena",
      type: "array",
      of: [{ type: "string" }],
    },
    { name: "duration", title: "Duración", type: "string" },
    {
      name: "premiered",
      title: "Estrenada",
      type: "boolean",
      description: "Sólo si la fuente o la artista confirman el estreno.",
      initialValue: false,
    },
    { name: "artDirectionNote", title: "Nota de dirección de arte", type: "text", rows: 5 },
    {
      name: "cast",
      title: "Elenco / intérpretes",
      type: "array",
      of: [{ type: "string" }],
    },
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
