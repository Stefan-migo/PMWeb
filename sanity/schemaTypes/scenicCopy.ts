import type { Rule, SchemaTypeDefinition } from "sanity";

const required = (rule: Rule) => rule.required();

const copyField = (name: string, title: string, fieldset: string) => ({
  name,
  title,
  type: "string" as const,
  fieldset,
});

export const scenicCopy: SchemaTypeDefinition = {
  name: "scenicCopy",
  title: "Escénico · textos de secciones",
  type: "document",
  fieldsets: [
    { name: "works", title: "Obras seleccionadas", options: { collapsible: true } },
    { name: "international", title: "Escenarios y encuentros", options: { collapsible: true } },
    { name: "trajectory", title: "Formación y recorrido", options: { collapsible: true } },
    { name: "contact", title: "Contacto", options: { collapsible: true } },
  ],
  fields: [
    { name: "title", title: "Nombre interno", type: "string", initialValue: "Escénico · textos", validation: required },
    copyField("worksEyebrow", "Antetítulo", "works"),
    copyField("worksNote", "Nota al margen", "works"),
    copyField("worksHeading", "Título de la sección", "works"),
    copyField("worksIntro", "Introducción", "works"),
    copyField("internationalEyebrow", "Antetítulo", "international"),
    copyField("internationalNoteBefore", "Nota · Chile", "international"),
    copyField("internationalNoteAfter", "Nota · Colombia", "international"),
    copyField("internationalHeading", "Título de la sección", "international"),
    copyField("internationalIntro", "Introducción", "international"),
    copyField("trajectoryEyebrow", "Antetítulo", "trajectory"),
    copyField("trajectoryHeading", "Título de la sección", "trajectory"),
    copyField("trajectoryIntro", "Introducción", "trajectory"),
    copyField("trajectoryExpandLabel", "Texto del enlace para expandir", "trajectory"),
    copyField("contactEyebrow", "Antetítulo", "contact"),
    copyField("contactHeading", "Título de la sección", "contact"),
    copyField("contactIntro", "Introducción", "contact"),
    {
      name: "isPublished",
      title: "Publicado",
      type: "boolean",
      description: "Si está desactivado, el sitio usa los textos originales.",
      initialValue: true,
    },
  ],
  preview: { select: { title: "title" } },
};
