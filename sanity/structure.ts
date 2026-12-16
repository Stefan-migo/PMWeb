import type { StructureBuilder, StructureResolver, ListItemBuilder } from "sanity/structure";

/** A singleton document: one fixed _id, opened straight from the desk. */
const singleton = (
  S: StructureBuilder,
  schemaType: string,
  documentId: string,
  title: string,
): ListItemBuilder =>
  S.listItem()
    .title(title)
    .child(S.document().schemaType(schemaType).documentId(documentId).title(title));

const documentList = (
  S: StructureBuilder,
  schemaType: string,
  title: string,
  filter?: string,
  template?: string,
): ListItemBuilder =>
  S.listItem()
    .title(title)
    .child(
      S.documentTypeList(schemaType)
        .title(title)
        .filter(filter ?? '_type == "' + schemaType + '"')
        .initialValueTemplates(template ? [S.initialValueTemplateItem(template)] : []),
    );

const area = (S: StructureBuilder, title: string, items: ListItemBuilder[]) =>
  S.listItem()
    .title(title)
    .child(S.list().title(title).items(items));

/**
 * Studio navigation grouped by area of the site: Tatuajes first, then
 * Escénico, then Arte. Each area lists its own documents and page copy so the
 * artist never edits a section from a mixed list.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenido")
    .items([
      area(S, "Tatuajes", [
        documentList(S, "tattoo", "Portafolio", '_type == "tattoo" && isDesign != true', "tattoo-portfolio"),
        documentList(S, "tattoo", "Diseños disponibles", '_type == "tattoo" && isDesign == true', "tattoo-design"),
        singleton(S, "tattooCopy", "tattooCopy", "Textos e imágenes de Tatuajes"),
        singleton(S, "pageContent", "pageContent-tatuajes-sobre-mi", "Sobre mí · historia"),
        singleton(S, "aftercareGuide", "aftercareGuide", "Guía de cuidados"),
        singleton(S, "quoteGuide", "quoteGuide", "Cómo cotizar"),
      ]),
      area(S, "Escénico", [
        documentList(S, "scenicWork", "Obras escénicas"),
        singleton(S, "scenicCopy", "scenicCopy", "Textos de las secciones"),
        singleton(S, "pageContent", "pageContent-escenico", "Página Escénico"),
      ]),
      area(S, "Arte", [
        documentList(S, "artwork", "Obras de arte"),
        singleton(S, "pageContent", "pageContent-arte-sobre-mi", "Mi mirada (Sobre mí)"),
        singleton(S, "trajectory", "trajectory", "Trayectoria"),
      ]),
    ]);
