import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  getTattooCopy,
  toTattooCopy,
  type TattooCopyDoc,
} from "@/app/_lib/tattoo/tattoo-copy";
import { TatuajesPageV2 } from "@/app/_components/blocks/TatuajesPageV2/TatuajesPageV2";

const doc: TattooCopyDoc = {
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
  aboutImage: {
    src: "https://cdn.sanity.io/images/q99vq6fn/production/retrato.webp",
    alt: "  Retrato de la artista ",
  },
  universeStyles: ["Blackwork", "", "Linework"],
  careSignalsNormalItems: ["Picazón", "  "],
  unknownField: "ignored",
};

describe("tattoo copy loader", () => {
  it("maps the Sanity document, trimming texts and dropping incomplete items", () => {
    const copy = toTattooCopy(doc);

    expect(copy?.landingWorkEyebrow).toBe("01 / Piezas nuevas");
    expect(copy?.landingWorkAside).toBe("Línea y color.\nPiezas recientes.");
    expect(copy?.heroImages).toEqual([
      { src: "https://cdn.sanity.io/images/q99vq6fn/production/hero-a.webp", alt: "Hero A" },
    ]);
    expect(copy?.landingQuoteSteps).toEqual([{ title: "Cuéntame", text: "Tu idea primero." }]);
    expect(copy?.landingCarePoints).toEqual(["Lava con calma", "Hidrata"]);
    expect(copy?.aboutImage).toEqual({
      src: "https://cdn.sanity.io/images/q99vq6fn/production/retrato.webp",
      alt: "Retrato de la artista",
    });
    expect(copy?.universeStyles).toEqual(["Blackwork", "Linework"]);
    expect(copy?.careSignalsNormalItems).toEqual(["Picazón"]);
    expect(copy?.portfolioLead).toBe("");
  });

  it("returns null when there is no document or Sanity fails", async () => {
    expect(toTattooCopy(null)).toBeNull();
    expect(await getTattooCopy(async () => null)).toBeNull();
    expect(
      await getTattooCopy(async () => {
        throw new Error("offline");
      }),
    ).toBeNull();
  });

  it("uses the Sanity hero images and landing copy when provided", async () => {
    const mapped = toTattooCopy(doc)!;
    const copy = { ...mapped, heroImages: [{ src: "/hero-a.webp", alt: "Hero A" }] };
    render(<TatuajesPageV2 copy={copy} />);

    expect(screen.getByText("El oficio de")).toBeInTheDocument();
    expect(screen.getByText("hacerlo tuyo.")).toBeInTheDocument();
    expect(screen.getByText("01 / Piezas nuevas")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ver el portafolio/ })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /^Ver foto/ })).toHaveLength(1);
    expect(screen.getByText("Cuéntame")).toBeInTheDocument();
    expect(screen.getByText("Lava con calma")).toBeInTheDocument();
  });
});
