import { describe, expect, it } from "vitest";
import {
  getArteGalleryCopy,
  getArteLanding,
  getArteSobreMi,
  getArteTienda,
  toArteLandingCopy,
  toArteTiendaCopy,
  type ArteLandingDoc,
} from "@/app/_lib/arte/arte-pages";

const landingDoc: ArteLandingDoc = {
  heroTitle: "  La vida en otros colores. ",
  heroKicker: "CUERPO · COLOR · IMAGINACIÓN",
  galleryTitle: "Un mundo para",
  galleryTitleEm: "mirar de cerca.",
  galleryIntro: "Línea uno.\nLínea dos.",
  heroImages: [
    { src: "https://cdn.sanity.io/images/q99vq6fn/production/hero-01.webp", alt: "Obra 1", bg: "#ce0700", ink: "#fff8e8" },
    { src: "", alt: "Sin imagen" },
    { src: "https://cdn.sanity.io/images/q99vq6fn/production/hero-03.webp", alt: "Obra 3", bg: "", ink: null },
  ],
  miradaImage: { src: "https://cdn.sanity.io/images/q99vq6fn/production/mirada.webp", alt: "  Mirada " },
  unknownField: "ignored",
};

describe("arte page copy loaders", () => {
  it("maps the landing document, hero images and mirada image", () => {
    const copy = toArteLandingCopy(landingDoc);

    expect(copy?.heroTitle).toBe("La vida en otros colores.");
    expect(copy?.galleryIntro).toBe("Línea uno.\nLínea dos.");
    expect(copy?.heroImages).toEqual([
      { src: "https://cdn.sanity.io/images/q99vq6fn/production/hero-01.webp", alt: "Obra 1", bg: "#ce0700", ink: "#fff8e8" },
      { src: "https://cdn.sanity.io/images/q99vq6fn/production/hero-03.webp", alt: "Obra 3", bg: "#ffffff", ink: "#2b2238" },
    ]);
    expect(copy?.miradaImage).toEqual({
      src: "https://cdn.sanity.io/images/q99vq6fn/production/mirada.webp",
      alt: "Mirada",
    });
    expect(copy?.contactTitle).toBeUndefined();
  });

  it("hides a field when its Mostrar toggle is off", () => {
    const hidden = toArteLandingCopy({ ...landingDoc, showHeroTitle: false });
    expect(hidden?.heroTitle).toBe("");
    const shown = toArteLandingCopy({ ...landingDoc, showHeroTitle: true });
    expect(shown?.heroTitle).toBe("La vida en otros colores.");
  });

  it("maps the shop products and shipping paragraphs", () => {
    const copy = toArteTiendaCopy({
      pageTitle: "Tienda",
      shippingParagraphs: ["Envíos a Chile.", "  "],
      products: [
        { label: "Marco", name: "Print 1", detail: "Lienzo", price: "$10.000" },
        { name: "", detail: "Sin nombre" },
      ],
    });

    expect(copy?.pageTitle).toBe("Tienda");
    expect(copy?.shippingParagraphs).toEqual(["Envíos a Chile."]);
    expect(copy?.products).toHaveLength(1);
    expect(copy?.products[0].image).toBeNull();
  });

  it("returns null when a document is missing or Sanity fails", async () => {
    expect(toArteLandingCopy(null)).toBeNull();
    expect(await getArteLanding(async () => null)).toBeNull();
    expect(await getArteGalleryCopy(async () => { throw new Error("offline"); })).toBeNull();
    expect(await getArteSobreMi(async () => null)).toBeNull();
    expect(await getArteTienda(async () => { throw new Error("offline"); })).toBeNull();
  });
});
