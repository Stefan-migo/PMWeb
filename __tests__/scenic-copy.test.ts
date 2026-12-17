/**
 * Editable copy and images of /escenico (scenicLanding document) and the work
 * sheet labels (scenicSheetCopy).
 */
import { describe, expect, it } from "vitest";
import {
  getScenicLanding,
  toScenicLanding,
  type ScenicLandingDoc,
  type ScenicLandingLoader,
} from "@/app/_lib/scenic/scenic-landing";
import {
  getScenicSheetCopy,
  toScenicSheetCopy,
} from "@/app/_lib/scenic/scenic-sheet-copy";

const doc = (overrides: Partial<ScenicLandingDoc> = {}): ScenicLandingDoc => ({
  heroImages: [
    { src: "https://cdn.sanity.io/hero-1.webp", alt: "Hero 1", title: "Tensión Superficial" },
    { src: "", alt: "Sin imagen" },
  ],
  heroAuthor: "  MACARENA ALMEIDA ",
  heroDiscipline: "ARTES ESCÉNICAS",
  heroExploreLabel: "EXPLORAR",
  worksEyebrow: "01 / OBRAS SELECCIONADAS",
  worksHeading: "La escena, un cuerpo vivo.",
  worksIntro: "Vestuario y máscaras.",
  worksOtherLabel: "OTROS CRUCES CREATIVOS",
  worksExploreLabel: "Explorar obra",
  aboutEyebrow: "02 / MI MIRADA",
  aboutHeading: "De las artes visuales al cuerpo en escena.",
  aboutBody: [
    { _type: "block", children: [{ text: "Soy Macarena Almeida." }] },
    { _type: "block", children: [{ text: "Mi práctica cruza el dibujo." }] },
  ],
  aboutQuote: "La escena construye.",
  aboutImage: { src: "https://cdn.sanity.io/about.webp", alt: "Macarena" },
  aboutImageCaption: "CUERPO · LUZ",
  internationalStages: [
    {
      name: "Afro Malanga",
      detail: "Festival Corona",
      place: "Cartagena",
      role: "Intérprete",
      image: { src: "https://cdn.sanity.io/stage.webp", alt: "Escenario" },
    },
  ],
  galleryImages: [{ src: "https://cdn.sanity.io/escena.webp", alt: "Escena" }],
  mainTimeline: [{ period: "2025–26", title: "Dirección de arte", detail: "Escena." }],
  fullTimeline: [{ period: "2010", title: "Licenciatura en Artes", detail: "PUC." }],
  contactEmail: "hola@pajaromaca.cl",
  contactCity: "Villarrica, Chile",
  contactInstagramLabel: "Instagram",
  contactInstagramDetail: "@pajaro_maca",
  contactInstagramUrl: "https://instagram.com/pajaro_maca",
  contactPhoneLabel: "Teléfono",
  contactPhoneDetail: "+56 9 1234 5678",
  contactPhoneUrl: "tel:+56912345678",
  contactPortfolioLabel: "Portafolio escénico",
  contactPortfolioDetail: "Descargar PDF",
  ...overrides,
});

const loader = (value: ScenicLandingDoc | null): ScenicLandingLoader => async () => value;
const failing: ScenicLandingLoader = async () => {
  throw new Error("Sanity unreachable");
};

describe("toScenicLanding", () => {
  it("maps hero images, sections, about, stages, gallery, timeline and contact", () => {
    const copy = toScenicLanding(doc());

    expect(copy?.hero.images).toEqual([
      { src: "https://cdn.sanity.io/hero-1.webp", alt: "Hero 1", title: "Tensión Superficial" },
    ]);
    expect(copy?.hero.author).toBe("MACARENA ALMEIDA");
    expect(copy?.works.heading).toBe("La escena, un cuerpo vivo.");
    expect(copy?.about.lead).toBe("Soy Macarena Almeida.");
    expect(copy?.about.paragraphs).toEqual(["Mi práctica cruza el dibujo."]);
    expect(copy?.about.image?.src).toBe("https://cdn.sanity.io/about.webp");
    expect(copy?.international.stages).toHaveLength(1);
    expect(copy?.international.stages[0].photo?.src).toBe("https://cdn.sanity.io/stage.webp");
    expect(copy?.gallery.images).toHaveLength(1);
    expect(copy?.trajectory.main[0].title).toBe("Dirección de arte");
    expect(copy?.trajectory.full[0].period).toBe("2010");
    expect(copy?.contact.instagram.href).toBe("https://instagram.com/pajaro_maca");
  });

  it("leaves empty fields undefined so the page falls back to its static copy", () => {
    const copy = toScenicLanding(doc({ worksIntro: "   ", contactEmail: undefined }));

    expect(copy?.works.intro).toBeUndefined();
    expect(copy?.contact.email).toBeUndefined();
    expect(copy?.hero.author).toBe("MACARENA ALMEIDA");
  });

  it("hides a field when its Mostrar toggle is off", () => {
    const copy = toScenicLanding(
      doc({ worksIntro: "Texto propio", showWorksIntro: false } as ScenicLandingDoc),
    );
    expect(copy?.works.intro).toBe("");
    const shown = toScenicLanding(
      doc({ worksIntro: "Texto propio", showWorksIntro: true } as ScenicLandingDoc),
    );
    expect(shown?.works.intro).toBe("Texto propio");
  });

  it("returns null only when the document is missing", () => {
    expect(toScenicLanding(null)).toBeNull();
    expect(toScenicLanding({})?.works.heading).toBeUndefined();
  });
});

describe("getScenicLanding", () => {
  it("returns the published copy", async () => {
    const copy = await getScenicLanding(loader(doc()));
    expect(copy?.works.heading).toBe("La escena, un cuerpo vivo.");
  });

  it("returns null when the document is missing or Sanity fails", async () => {
    expect(await getScenicLanding(loader(null))).toBeNull();
    expect(await getScenicLanding(failing)).toBeNull();
  });
});

describe("scenic work sheet copy", () => {
  it("maps and trims the shared labels", async () => {
    const copy = toScenicSheetCopy({
      backLabel: "  Volver a Escénico ",
      kindObra: "Obra",
      premieredLabel: "Estrenada",
    });

    expect(copy?.backLabel).toBe("Volver a Escénico");
    expect(copy?.kindObra).toBe("Obra");
    expect(copy?.techHeading).toBeUndefined();
    expect(await getScenicSheetCopy(async () => null)).toBeNull();
  });
});
