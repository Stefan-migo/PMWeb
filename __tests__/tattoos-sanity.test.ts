/**
 * Tattoo content source over Sanity.
 *
 * The artist edits tattoos in the Studio; the approved local collection stays
 * as the fallback whenever the dataset is empty or unreachable.
 */
import { describe, expect, it } from "vitest";
import {
  getAvailableDesigns,
  getPortfolioImages,
  getPortfolioRecords,
  toTattooRecords,
  type TattooDoc,
  type TattooDocsLoader,
} from "@/app/_lib/queries/tattoos";
import { availableDesigns, portfolioImages } from "@/app/_lib/tattoo/designs";

const CDN = "https://cdn.sanity.io/images/q99vq6fn/production";

const doc = (overrides: Partial<TattooDoc> = {}): TattooDoc => ({
  id: "tattoo-1",
  title: "Una pieza",
  slug: "una-pieza",
  description: "Detalle",
  style: "Botánico",
  tags: ["Línea fina", null, " "],
  isDesign: false,
  availability: "Disponible",
  size: null,
  src: `${CDN}/a.webp`,
  alt: "texto alternativo",
  ...overrides,
});

const loader = (docs: TattooDoc[]): TattooDocsLoader => async () => docs;
const failing: TattooDocsLoader = async () => {
  throw new Error("Sanity unreachable");
};

describe("toTattooRecords", () => {
  it("maps tattoo documents to portfolio records in query order", () => {
    const records = toTattooRecords([
      doc({ id: "tattoo-1", title: "Primera" }),
      doc({ id: "tattoo-2", title: "Segunda", style: "Fauna", tags: ["Fauna"] }),
    ]);

    expect(records.map((record) => record.title)).toEqual(["Primera", "Segunda"]);
    expect(records.map((record) => record.sort_order)).toEqual([0, 1]);
    expect(records[0].image_path).toBe(`${CDN}/a.webp`);
    expect(records[0].style).toBe("Botánico");
    expect(records[0].tags).toEqual(["Línea fina"]);
    expect(records[1].style).toBe("Fauna");
    expect(records[1].is_published).toBe(true);
  });

  it("skips documents without an image URL", () => {
    const records = toTattooRecords([
      doc({ id: "sin-imagen", src: null }),
      doc({ id: "valida", src: `${CDN}/b.webp` }),
    ]);

    expect(records).toHaveLength(1);
    expect(records[0].id).toBe("valida");
  });

  it("marks reserved designs as not available", () => {
    const [available] = toTattooRecords([doc({ availability: "Reservado" })]);

    expect(available.availability).toBe("Reservado");
    expect(available.is_available).toBe(false);
  });

  it("defaults the title when Sanity returns none", () => {
    const [record] = toTattooRecords([doc({ title: null, slug: null })]);

    expect(record.title).toBe("Sin título");
    expect(record.slug).toBe("tattoo-1");
  });
});

describe("getPortfolioRecords", () => {
  it("serves the tattoos edited in Sanity when the dataset has content", async () => {
    const records = await getPortfolioRecords(loader([doc({ title: "Pieza nueva" })]));

    expect(records).toHaveLength(1);
    expect(records[0].title).toBe("Pieza nueva");
  });

  it("falls back to the local portfolio when the dataset is empty", async () => {
    const records = await getPortfolioRecords(loader([]));

    expect(records.map((record) => record.image_path)).toEqual(
      portfolioImages.map((image) => image.src),
    );
  });

  it("falls back to the local portfolio when Sanity fails", async () => {
    const records = await getPortfolioRecords(failing);

    expect(records).toHaveLength(portfolioImages.length);

    const images = await getPortfolioImages(failing);
    expect(images.map((image) => image.src)).toEqual(
      portfolioImages.map((image) => image.src),
    );
    for (const image of images) expect(image.alt.length).toBeGreaterThan(0);
  });
});

describe("getAvailableDesigns", () => {
  it("falls back to the local available designs when the dataset is empty or fails", async () => {
    expect(await getAvailableDesigns(loader([]))).toEqual(availableDesigns);
    expect(await getAvailableDesigns(failing)).toEqual(availableDesigns);
  });

  it("lists the designs offered from Sanity and keeps the reserved one visible as Reservado", async () => {
    const designs = await getAvailableDesigns(
      loader([
        doc({ id: "portfolio", title: "Solo portafolio", isDesign: false }),
        doc({
          id: "design",
          title: "Diseño disponible",
          isDesign: true,
          size: "Mediana",
          description: "Listo para reservar",
        }),
        doc({ id: "reservado", title: "Diseño reservado", isDesign: true, availability: "Reservado" }),
      ]),
    );

    expect(designs.map((design) => design.id)).toEqual(["design", "reservado"]);
    expect(designs[0].name).toBe("Diseño disponible");
    expect(designs[0].status).toBe("Disponible");
    expect(designs[0].size).toBe("Mediana");
    expect(designs[0].detail).toBe("Listo para reservar");
    expect(designs[1].status).toBe("Reservado");
  });
});
