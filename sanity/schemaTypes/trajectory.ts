import type { Rule, SchemaTypeDefinition } from "sanity";
import { copyField, withCopyToggles } from "./helpers";

const required = (rule: Rule) => rule.required();

export const trajectory: SchemaTypeDefinition = {
  name: "trajectory",
  title: "Trayectoria de arte",
  type: "document",
  fields: withCopyToggles([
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
    copyField("pageEyebrow", "Página · antetítulo"),
    copyField("pageTitle", "Página · título"),
    copyField("pageTitleEm", "Página · énfasis en cursiva"),
    copyField("pageLead", "Página · bajada", "text"),
    copyField("currentLabel", "Exposición actual · etiqueta"),
    copyField("showsHeading", "Exposiciones · título"),
    copyField("educationHeading", "Formación · título"),
    copyField("awardsHeading", "Reconocimientos · título"),
    copyField("ctaContactLabel", "Botón de contacto"),
    copyField("ctaAboutLabel", "Enlace a Mi mirada"),
    {
      name: "isPublished",
      title: "Publicada",
      type: "boolean",
      description: "Si está desactivada, el sitio usa la trayectoria original.",
      initialValue: true,
    },
  ]),
  preview: { select: { title: "title" } },
};
