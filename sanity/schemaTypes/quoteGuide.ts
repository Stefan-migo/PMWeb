import type { Rule, SchemaTypeDefinition } from "sanity";

const required = (rule: Rule) => rule.required();

export const quoteGuide: SchemaTypeDefinition = {
  name: "quoteGuide",
  title: "Página de cotizar",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Nombre interno",
      type: "string",
      initialValue: "Cómo cotizar",
      validation: required,
    },
    {
      name: "steps",
      title: "Pasos del proceso",
      type: "array",
      description: "Los pasos que se muestran antes de escribir.",
      validation: (rule) => rule.required().min(1),
      of: [
        {
          type: "object",
          name: "step",
          fields: [
            { name: "title", title: "Título", type: "string", validation: required },
            { name: "text", title: "Texto", type: "text", rows: 3, validation: required },
          ],
          preview: { select: { title: "title", subtitle: "text" } },
        },
      ],
    },
    {
      name: "faqs",
      title: "Preguntas frecuentes",
      type: "array",
      of: [
        {
          type: "object",
          name: "faq",
          fields: [
            { name: "question", title: "Pregunta", type: "string", validation: required },
            { name: "answer", title: "Respuesta", type: "text", rows: 3, validation: required },
          ],
          preview: { select: { title: "question" } },
        },
      ],
    },
    {
      name: "isPublished",
      title: "Publicada",
      type: "boolean",
      description: "Si está desactivada, el sitio usa los pasos y preguntas originales.",
      initialValue: true,
    },
  ],
  preview: { select: { title: "title" } },
};
