import type { Rule, SchemaTypeDefinition } from "sanity";

const required = (rule: Rule) => rule.required();

export const trajectory: SchemaTypeDefinition = {
  name: "trajectory",
  title: "Trayectoria de arte",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Nombre interno",
      type: "string",
      initialValue: "Trayectoria",
      validation: required,
    },
    {
      name: "currentShows",
      title: "En exhibición",
      type: "array",
      of: [
        {
          type: "object",
          name: "currentShow",
          fields: [
            { name: "title", title: "Exposición", type: "string", validation: required },
            { name: "venue", title: "Espacio o galería", type: "string", validation: required },
            { name: "year", title: "Año", type: "string", validation: required },
            { name: "date", title: "Fechas", type: "string", description: "Por ejemplo: Marzo — Junio 2026." },
          ],
          preview: { select: { title: "title", subtitle: "venue" } },
        },
      ],
    },
    {
      name: "pastShows",
      title: "Exposiciones realizadas",
      type: "array",
      of: [
        {
          type: "object",
          name: "pastShow",
          fields: [
            { name: "title", title: "Exposición", type: "string", validation: required },
            { name: "venue", title: "Espacio o galería", type: "string", validation: required },
            { name: "year", title: "Año", type: "string", validation: required },
          ],
          preview: { select: { title: "title", subtitle: "year" } },
        },
      ],
    },
    {
      name: "education",
      title: "Formación",
      type: "array",
      of: [
        {
          type: "object",
          name: "educationEntry",
          fields: [
            { name: "title", title: "Formación", type: "string", validation: required },
            { name: "meta", title: "Años e institución", type: "string", validation: required },
          ],
          preview: { select: { title: "title", subtitle: "meta" } },
        },
      ],
    },
    {
      name: "awards",
      title: "Reconocimientos",
      type: "array",
      of: [
        {
          type: "object",
          name: "awardEntry",
          fields: [
            { name: "title", title: "Reconocimiento", type: "string", validation: required },
            { name: "meta", title: "Año e institución", type: "string", validation: required },
          ],
          preview: { select: { title: "title", subtitle: "meta" } },
        },
      ],
    },
    {
      name: "pageEyebrow",
      title: "Página · antetítulo",
      type: "string",
    },
    { name: "pageTitle", title: "Página · título", type: "string" },
    { name: "pageTitleEm", title: "Página · énfasis en cursiva", type: "string" },
    { name: "pageLead", title: "Página · bajada", type: "text", rows: 3 },
    { name: "currentLabel", title: "Exposición actual · etiqueta", type: "string" },
    { name: "showsHeading", title: "Exposiciones · título", type: "string" },
    { name: "educationHeading", title: "Formación · título", type: "string" },
    { name: "awardsHeading", title: "Reconocimientos · título", type: "string" },
    { name: "ctaContactLabel", title: "Botón de contacto", type: "string" },
    { name: "ctaAboutLabel", title: "Enlace a Mi mirada", type: "string" },
    {
      name: "isPublished",
      title: "Publicada",
      type: "boolean",
      description: "Si está desactivada, el sitio usa la trayectoria original.",
      initialValue: true,
    },
  ],
  preview: { select: { title: "title" } },
};
