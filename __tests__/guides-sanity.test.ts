/**
 * Structured guide documents: aftercare, quoting and the art trajectory.
 * When Sanity has nothing published the loaders return null and the pages
 * keep their approved copy.
 */
import { describe, expect, it } from "vitest";
import {
  getAftercareGuide,
  getQuoteGuide,
  toAftercareGuide,
  toQuoteGuide,
  type AftercareGuideDoc,
  type QuoteGuideDoc,
} from "@/app/_lib/tattoo/guides-source";
import {
  getTrajectory,
  toTrajectory,
  type TrajectoryDoc,
} from "@/app/_lib/arte/trajectory-source";

const failing = async (): Promise<never> => {
  throw new Error("Sanity unreachable");
};

describe("aftercare guide", () => {
  const doc = (overrides: Partial<AftercareGuideDoc> = {}): AftercareGuideDoc => ({
    stages: [
      { tab: "Primeras 24 h", title: "El primer cuidado", text: "Lava con agua tibia." },
      { tab: "Días 2–5", title: "Con suavidad", text: "Aplica crema." },
    ],
    avoid: ["Sol directo", "  ", null, "Piscina o jacuzzi"],
    ...overrides,
  });

  it("maps the stages and the things to avoid", () => {
    const guide = toAftercareGuide(doc());

    expect(guide?.stages).toEqual([
      { tab: "Primeras 24 h", title: "El primer cuidado", text: "Lava con agua tibia." },
      { tab: "Días 2–5", title: "Con suavidad", text: "Aplica crema." },
    ]);
    expect(guide?.avoid).toEqual(["Sol directo", "Piscina o jacuzzi"]);
  });

  it("drops incomplete stages and returns null without stages", () => {
    const guide = toAftercareGuide(
      doc({ stages: [{ tab: "Sólo pestaña", title: null, text: "" }] }),
    );

    expect(guide).toBeNull();
  });

  it("returns null for a missing document or when Sanity fails", async () => {
    expect(toAftercareGuide(null)).toBeNull();
    expect(await getAftercareGuide(async () => null)).toBeNull();
    expect(await getAftercareGuide(failing)).toBeNull();
    expect((await getAftercareGuide(async () => doc()))?.stages).toHaveLength(2);
  });
});

describe("quote guide", () => {
  const doc = (overrides: Partial<QuoteGuideDoc> = {}): QuoteGuideDoc => ({
    steps: [
      { title: "Me escribes tu idea", text: "Cuéntame qué quieres tatuarte." },
      { title: "Boceto y presupuesto", text: "Revisamos la propuesta." },
    ],
    faqs: [{ question: "¿Cómo se calcula el precio?", answer: "Por tamaño y detalle." }, { question: "", answer: "x" }],
    ...overrides,
  });

  it("maps the steps and drops incomplete FAQs", () => {
    const guide = toQuoteGuide(doc());

    expect(guide?.steps).toHaveLength(2);
    expect(guide?.faqs).toEqual([
      { question: "¿Cómo se calcula el precio?", answer: "Por tamaño y detalle." },
    ]);
  });

  it("returns null when there are no steps and tolerates an empty FAQ list", async () => {
    expect(toQuoteGuide(doc({ steps: [] }))).toBeNull();
    expect(toQuoteGuide(doc({ faqs: [] }))?.faqs).toEqual([]);
    expect(await getQuoteGuide(failing)).toBeNull();
    expect(await getQuoteGuide(async () => null)).toBeNull();
  });
});

describe("art trajectory", () => {
  const doc = (overrides: Partial<TrajectoryDoc> = {}): TrajectoryDoc => ({
    currentShows: [
      { title: "Conexiones Contemporáneas", venue: "Galería Fundación, Santiago", year: "2026", date: "Marzo — Junio 2026" },
    ],
    pastShows: [
      { title: "Formas del Silencio", venue: "Centro Cultural La Moneda, Santiago", year: "2025" },
      { title: "Sin año", venue: "Sin fecha", year: null },
    ],
    education: [{ title: "Licenciatura en Artes Visuales", meta: "2015 - 2019 · Universidad de Chile" }],
    awards: [{ title: "Premio Artes Visuales", meta: "2024 · Institución" }],
    ...overrides,
  });

  it("maps shows, education and awards and marks the current show", () => {
    const data = toTrajectory(doc());

    expect(data?.currentShows).toEqual([
      {
        title: "Conexiones Contemporáneas",
        venue: "Galería Fundación, Santiago",
        year: "2026",
        date: "Marzo — Junio 2026",
        current: true,
      },
    ]);
    expect(data?.pastShows).toEqual([
      { title: "Formas del Silencio", venue: "Centro Cultural La Moneda, Santiago", year: "2025" },
    ]);
    expect(data?.education).toHaveLength(1);
    expect(data?.awards).toEqual([{ title: "Premio Artes Visuales", meta: "2024 · Institución" }]);
  });

  it("returns null when nothing valid is published or Sanity fails", async () => {
    expect(toTrajectory({})).toBeNull();
    expect(toTrajectory(null)).toBeNull();
    expect(await getTrajectory(failing)).toBeNull();
    expect(await getTrajectory(async () => null)).toBeNull();
    expect((await getTrajectory(async () => doc()))?.pastShows).toHaveLength(1);
  });
});
