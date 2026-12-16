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

/** A folder that groups everything editable for one page of the site. */
const pageFolder = (S: StructureBuilder, title: string, items: ListItemBuilder[]) =>
  S.listItem()
    .title(title)
    .child(S.list().title(title).items(items));

const area = (S: StructureBuilder, title: string, items: ListItemBuilder[]) =>
  S.listItem()
    .title(title)
    .child(S.list().title(title).items(items));

/**
 * Studio navigation grouped by area and then by page path: each route of the
 * site is one folder that holds its copy document and, when it has one, its
 * collection of pieces or guide.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenido")
    .items([
      area(S, "Tatuajes", [
        singleton(S, "tattooLanding", "tattooLanding", "Landing Page (/tatuajes)"),
        pageFolder(S, "Portafolio (/tatuajes/portafolio)", [
          singleton(S, "tattooPortfolioCopy", "tattooPortfolioCopy", "Textos e imágenes del portafolio"),
          documentList(S, "tattoo", "Piezas del portafolio", '_type == "tattoo" && isDesign != true', "tattoo-portfolio"),
        ]),
        pageFolder(S, "Diseños disponibles (/tatuajes/disenos-disponibles)", [
          singleton(S, "tattooDesignsCopy", "tattooDesignsCopy", "Textos e imágenes de diseños"),
          documentList(S, "tattoo", "Diseños", '_type == "tattoo" && isDesign == true', "tattoo-design"),
        ]),
        singleton(S, "tattooSobreMi", "tattooSobreMi", "Sobre mí (/tatuajes/sobre-mi)"),
        pageFolder(S, "Guía de cuidados (/tatuajes/cuidados)", [
          singleton(S, "tattooCuidados", "tattooCuidados", "Textos e imágenes de cuidados"),
          singleton(S, "aftercareGuide", "aftercareGuide", "Etapas y qué evitar"),
        ]),
        pageFolder(S, "Cómo cotizar (/tatuajes/cotizar)", [
          singleton(S, "tattooCotizar", "tattooCotizar", "Textos e imágenes de cómo cotizar"),
          singleton(S, "quoteGuide", "quoteGuide", "Pasos y preguntas"),
        ]),
      ]),
      area(S, "Escénico", [
        singleton(S, "scenicLanding", "scenicLanding", "Landing (/escenico)"),
        pageFolder(S, "Ficha de obra (/escenico/[slug])", [
          singleton(S, "scenicSheetCopy", "scenicSheetCopy", "Textos de la ficha"),
          documentList(S, "scenicWork", "Fichas de obra"),
        ]),
      ]),
      area(S, "Arte", [
        singleton(S, "arteLanding", "arteLanding", "Landing (/arte)"),
        pageFolder(S, "Galería (/arte/galeria)", [
          singleton(S, "arteGalleryCopy", "arteGalleryCopy", "Textos de la galería"),
          documentList(S, "artwork", "Obras"),
          singleton(S, "arteWorkDetailCopy", "arteWorkDetailCopy", "Textos del detalle de obra (/arte/galeria/[slug])"),
        ]),
        singleton(S, "arteSobreMi", "arteSobreMi", "Mi mirada (/arte/sobre-mi)"),
        singleton(S, "trajectory", "trajectory", "Trayectoria (/arte/trayectoria)"),
        singleton(S, "arteTienda", "arteTienda", "Tienda (/arte/tienda)"),
      ]),
    ]);
