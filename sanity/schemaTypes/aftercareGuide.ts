import type { Rule, SchemaTypeDefinition } from "sanity";

const required = (rule: Rule) => rule.required();

export const aftercareGuide: SchemaTypeDefinition = {
  name: "aftercareGuide",
  title: "Guía de cuidados",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Nombre interno",
      type: "string",
      description: "Sólo para ubicarla en el Studio.",
      initialValue: "Guía de cuidados",
      validation: required,
    },
    {
      name: "stages",
      title: "Etapas",
      type: "array",
      description: "Las etapas son las pestañas de la guía, en este orden.",
      validation: (rule) => rule.required().min(1),
      of: [
        {
          type: "object",
          name: "stage",
          fields: [
            { name: "tab", title: "Etapa (pestaña)", type: "string", validation: required },
            { name: "title", title: "Título", type: "string", validation: required },
            { name: "text", title: "Texto", type: "text", rows: 3, validation: required },
          ],
          preview: { select: { title: "tab", subtitle: "title" } },
        },
      ],
    },
    {
      name: "avoid",
      title: "Cosas a evitar",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "isPublished",
      title: "Publicada",
      type: "boolean",
      description: "Si está desactivada, el sitio usa la guía original.",
      initialValue: true,
    },
  ],
  preview: { select: { title: "title", subtitle: "stages.tab" } },
};
