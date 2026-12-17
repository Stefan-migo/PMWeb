import type { SchemaTypeDefinition } from "sanity";
import { copyField, required, withCopyToggles } from "./helpers";

export const arteTienda: SchemaTypeDefinition = {
  name: "arteTienda",
  title: "Tienda · textos y productos",
  type: "document",
  fieldsets: [
    { name: "head", title: "Encabezado", options: { collapsible: true } },
    { name: "products", title: "Productos", options: { collapsible: true } },
    { name: "shipping", title: "Información de envíos", options: { collapsible: true } },
  ],
  fields: withCopyToggles([
    { name: "title", title: "Nombre interno", type: "string", initialValue: "Tienda", validation: required },
    copyField("eyebrow", "Antetítulo", "string", "head"),
    copyField("pageTitle", "Título", "string", "head"),
    copyField("pageLead", "Bajada", "text", "head"),
    {
      name: "products",
      title: "Productos",
      type: "array",
      fieldset: "products",
      of: [
        {
          name: "product",
          title: "Producto",
          type: "object",
          fields: [
            { name: "label", title: "Texto del marco (sin imagen)", type: "string" },
            { name: "name", title: "Título", type: "string" },
            { name: "detail", title: "Detalle", type: "string" },
            { name: "price", title: "Precio", type: "string" },
            {
              name: "image",
              title: "Imagen",
              type: "image",
              options: { hotspot: true },
              fields: [{ name: "alt", title: "Texto alternativo", type: "string" }],
            },
          ],
          preview: { select: { title: "name", subtitle: "price", media: "image" } },
        },
      ],
    },
    copyField("shippingHeading", "Envíos · título", "string", "shipping"),
    { name: "shippingParagraphs", title: "Envíos · párrafos", type: "array", fieldset: "shipping", of: [{ type: "text" }] },
    { name: "isPublished", title: "Publicado", type: "boolean", description: "Si está desactivado, el sitio usa los textos originales.", initialValue: true },
  ]),
  preview: { select: { title: "title" } },
};
