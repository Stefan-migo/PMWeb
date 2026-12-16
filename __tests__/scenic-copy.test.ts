/**
 * Section copy of /escenico (scenicCopy document).
 * Empty fields fall back to the approved static copy on the page.
 */
import { describe, expect, it } from "vitest";
import {
  getScenicCopy,
  toScenicCopy,
  type ScenicCopyDoc,
  type ScenicCopyLoader,
} from "@/app/_lib/scenic/scenic-copy";

const doc = (overrides: Partial<ScenicCopyDoc> = {}): ScenicCopyDoc => ({
  worksEyebrow: " 01 / OBRAS SELECCIONADAS ",
  worksNote: "El movimiento también se construye con la mirada.",
  worksHeading: "La escena, un cuerpo vivo.",
  worksIntro: "Vestuario, máscaras y atmósferas.",
  internationalEyebrow: "03 / ESCENARIOS & ENCUENTROS",
  internationalNoteBefore: "Chile",
  internationalNoteAfter: "Colombia",
  internationalHeading: "Un lenguaje que viaja.",
  internationalIntro: "Danza afro y creación colectiva.",
  trajectoryEyebrow: "04 / FORMACIÓN & RECORRIDO",
  trajectoryHeading: "Una práctica en movimiento.",
  trajectoryIntro: "Artes visuales, danza y gestión cultural.",
  trajectoryExpandLabel: "Ver formación y trayectoria completa",
  contactEyebrow: "05 / CONTACTO",
  contactHeading: "Hagamos escena.",
  contactIntro: "Para proyectos escénicos y colaboraciones.",
  ...overrides,
});

const loader = (value: ScenicCopyDoc | null): ScenicCopyLoader => async () => value;
const failing: ScenicCopyLoader = async () => {
  throw new Error("Sanity unreachable");
};

describe("toScenicCopy", () => {
  it("maps and trims the four sections", () => {
    const copy = toScenicCopy(doc());

    expect(copy?.works.eyebrow).toBe("01 / OBRAS SELECCIONADAS");
    expect(copy?.works.heading).toBe("La escena, un cuerpo vivo.");
    expect(copy?.international.noteBefore).toBe("Chile");
    expect(copy?.international.noteAfter).toBe("Colombia");
    expect(copy?.trajectory.expandLabel).toBe("Ver formación y trayectoria completa");
    expect(copy?.contact.heading).toBe("Hagamos escena.");
  });

  it("keeps empty fields empty so the page falls back to its static copy", () => {
    const copy = toScenicCopy(doc({ worksNote: "   ", contactHeading: null }));

    expect(copy?.works.note).toBe("");
    expect(copy?.contact.heading).toBe("");
    expect(copy?.works.eyebrow).toBe("01 / OBRAS SELECCIONADAS");
  });

  it("returns null when nothing is filled or the document is missing", () => {
    expect(toScenicCopy(null)).toBeNull();
    const empty: ScenicCopyDoc = {
      worksEyebrow: "",
      worksNote: null,
      worksHeading: " ",
    };
    expect(toScenicCopy(empty)).toBeNull();
  });
});

describe("getScenicCopy", () => {
  it("returns the published copy", async () => {
    const copy = await getScenicCopy(loader(doc()));

    expect(copy?.works.intro).toBe("Vestuario, máscaras y atmósferas.");
  });

  it("returns null when the document is missing or Sanity fails", async () => {
    expect(await getScenicCopy(loader(null))).toBeNull();
    expect(await getScenicCopy(failing)).toBeNull();
  });
});
