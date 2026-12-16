import type { Rule, SchemaTypeDefinition } from "sanity";

const required = (rule: Rule) => rule.required();

export const pageContent: SchemaTypeDefinition = {
  name: "pageContent",
  title: "Contenido de página",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Nombre de la página",
      type: "string",
      description: "Sólo para ubicarla en el Studio, por ejemplo «Escénico».",
      validation: required,
    },
    {
      name: "route",
      title: "Ruta de la página",
      type: "string",
      description: "La clave que usa el sitio: escenico, arte/sobre-mi, tatuajes/cuidados.",
      validation: required,
    },
    {
      name: "sections",
      title: "Secciones",
      type: "array",
      of: [
        {
          name: "section",
          title: "Sección",
          type: "object",
          fields: [
            { name: "heading", title: "Título", type: "string" },
            {
              name: "body",
              title: "Texto",
              type: "array",
              description: "Cada párrafo por separado.",
              of: [{ type: "block" }],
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
                  description: "Describí la imagen en una frase para lectores de pantalla.",
                },
              ],
            },
          ],
          preview: { select: { title: "heading", media: "image" } },
        },
      ],
    },
    {
      name: "isPublished",
      title: "Publicada",
      type: "boolean",
      description: "Si está desactivada, el sitio usa el texto original de la página.",
      initialValue: true,
    },
  ],
  preview: { select: { title: "title", subtitle: "route" } },
};
