import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  getTattooLanding,
  getTattooSobreMi,
  toTattooLanding,
  toTattooSobreMi,
  type TattooLandingDoc,
} from "@/app/_lib/tattoo/tattoo-copy";
import { TatuajesPageV2 } from "@/app/_components/blocks/TatuajesPageV2/TatuajesPageV2";

const landingDoc: TattooLandingDoc = {
  landingWorkEyebrow: "  01 / Piezas nuevas  ",
  landingWorkTitle: "El oficio de",
  landingWorkTitleEm: "hacerlo tuyo.",
  landingWorkAside: "Línea y color.\nPiezas recientes.",
  landingWorkCta: "Ver el portafolio",
  landingQuoteSteps: [
    { title: "Cuéntame", text: "Tu idea primero." },
    { title: "", text: "Paso incompleto" },
  ],
  landingCarePoints: ["Lava con calma", "", "Hidrata"],
  heroImages: [
    { src: "https://cdn.sanity.io/images/q99vq6fn/production/hero-a.webp", alt: "Hero A" },
    { src: "", alt: "Sin imagen" },
  ],
  landingAboutImage: {
    src: "https://cdn.sanity.io/images/q99vq6fn/production/about.webp",
    alt: "  Retrato de la artista ",
  },
  unknownField: "ignored",
};

const sobreMiDoc = {
  aboutTitle: "Mi trazo.",
  aboutTitleEm: "Tu historia.",
  aboutImage: { src: "https://cdn.sanity.io/images/q99vq6fn/production/retrato.webp", alt: "Retrato" },
  aboutStory: [
    { _type: "block", children: [{ text: "Soy tatuadora." }] },
    { _type: "block", children: [{ text: "Cada tatuaje es una colaboración." }] },
  ],
  universeStyles: ["Blackwork", "", "Linework"],
};

describe("tattoo page copy loaders", () => {
  it("maps the landing document, trimming texts and dropping incomplete items", () => {
    const copy = toTattooLanding(landingDoc);

    expect(copy?.landingWorkEyebrow).toBe("01 / Piezas nuevas");
    expect(copy?.landingWorkAside).toBe("Línea y color.\nPiezas recientes.");
    expect(copy?.heroImages).toEqual([
      { src: "https://cdn.sanity.io/images/q99vq6fn/production/hero-a.webp", alt: "Hero A" },
    ]);
    expect(copy?.landingAboutImage).toEqual({
      src: "https://cdn.sanity.io/images/q99vq6fn/production/about.webp",
      alt: "Retrato de la artista",
    });
    expect(copy?.landingQuoteSteps).toEqual([{ title: "Cuéntame", text: "Tu idea primero." }]);
    expect(copy?.landingCarePoints).toEqual(["Lava con calma", "Hidrata"]);
    expect(copy?.landingIntroClaim).toBeUndefined();
  });

  it("maps the Sobre mí document including the story paragraphs and styles", () => {
    const copy = toTattooSobreMi(sobreMiDoc);

    expect(copy?.aboutTitle).toBe("Mi trazo.");
    expect(copy?.aboutImage?.alt).toBe("Retrato");
    expect(copy?.aboutStory).toEqual(["Soy tatuadora.", "Cada tatuaje es una colaboración."]);
    expect(copy?.universeStyles).toEqual(["Blackwork", "Linework"]);
    expect(copy?.aboutCtaLabel).toBeUndefined();
  });

  it("returns null when there is no document or Sanity fails", async () => {
    expect(toTattooLanding(null)).toBeNull();
    expect(toTattooSobreMi(null)).toBeNull();
    expect(await getTattooLanding(async () => null)).toBeNull();
    expect(await getTattooSobreMi(async () => null)).toBeNull();
    expect(
      await getTattooLanding(async () => {
        throw new Error("offline");
      }),
    ).toBeNull();
    expect(
      await getTattooSobreMi(async () => {
        throw new Error("offline");
      }),
    ).toBeNull();
  });

  it("hides a field when its Mostrar toggle is off, even if it has text", () => {
    const copy = toTattooLanding({
      ...landingDoc,
      landingWorkEyebrow: "01 / Piezas nuevas",
      showLandingWorkEyebrow: false,
    });
    expect(copy?.landingWorkEyebrow).toBe("");

    const shown = toTattooLanding({
      ...landingDoc,
      landingWorkEyebrow: "01 / Piezas nuevas",
      showLandingWorkEyebrow: true,
    });
    expect(shown?.landingWorkEyebrow).toBe("01 / Piezas nuevas");

    const rendered = {
      ...toTattooLanding({
        ...landingDoc,
        landingWorkEyebrow: "01 / Piezas nuevas",
        showLandingWorkEyebrow: false,
      })!,
      heroImages: [{ src: "/hero-a.webp", alt: "Hero A" }],
      landingAboutImage: { src: "/about.webp", alt: "About" },
    };
    render(<TatuajesPageV2 copy={rendered} />);
    expect(screen.queryByText("01 / Piezas nuevas")).not.toBeInTheDocument();
  });

  it("uses the Sanity hero images, about image and landing copy when provided", () => {
    const mapped = toTattooLanding(landingDoc)!;
    const copy = {
      ...mapped,
      heroImages: [{ src: "/hero-a.webp", alt: "Hero A" }],
      landingAboutImage: { src: "/about.webp", alt: "About" },
    };
    const { container } = render(<TatuajesPageV2 copy={copy} />);

    expect(screen.getByText("El oficio de")).toBeInTheDocument();
    expect(screen.getByText("hacerlo tuyo.")).toBeInTheDocument();
    expect(screen.getByText("01 / Piezas nuevas")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ver el portafolio/ })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /^Ver foto/ })).toHaveLength(1);
    expect(screen.getByText("Cuéntame")).toBeInTheDocument();
    expect(screen.getByText("Lava con calma")).toBeInTheDocument();
    expect(container.querySelector('img[src*="about.webp"]')).not.toBeNull();
    expect(screen.getByRole("link", { name: /Conoce mi universo/ })).toHaveAttribute(
      "href",
      "/tatuajes/sobre-mi",
    );
  });
});
