/**
 * Scenic work sheets (/escenico/[slug]) over the scenicWork documents.
 */
import { describe, expect, it } from "vitest";
import {
  getScenicSheetBySlug,
  getScenicSheets,
  toScenicSheets,
} from "@/app/_lib/scenic/scenic-sheets";
import { works as staticWorks } from "@/app/_lib/scenic/content";
import {
  featuredWorks,
  otherWorks,
  refreshFeaturedWorks,
  refreshOtherWorks,
} from "@/app/_lib/scenic/portfolio";
import type { ScenicDocsLoader, ScenicWorkDoc } from "@/app/_lib/queries/scenic";

const doc = (overrides: Partial<ScenicWorkDoc> = {}): ScenicWorkDoc => ({
  id: "sheet-tension",
  title: "Tensión Superficial",
  slug: "tension-superficial",
  description: "Primer párrafo.\n\nSegundo párrafo.",
  kind: "obra",
  yearLabel: "2025-2026",
  entity: "Compañía Liquén",
  place: null,
  credits: [
    { role: "Dirección artística y coreografía", person: "Kattya Soto" },
    { role: "", person: "Sin rol" },
    { role: null, person: "Sin rol" },
  ],
  macarenaRoles: ["Dirección de arte", "  ", null],
  duration: "42 minutos",
  premiered: true,
  artDirectionNote: "El agua como principio de cambio.",
  cast: ["Macarena Almeida", "", null],
  ...overrides,
});

const loader = (docs: ScenicWorkDoc[]): ScenicDocsLoader => async () => docs;
const failing: ScenicDocsLoader = async () => {
  throw new Error("Sanity unreachable");
};

describe("toScenicSheets", () => {
  it("maps a scenicWork document to the work sheet shape", () => {
    const [sheet] = toScenicSheets([doc()]);

    expect(sheet.slug).toBe("tension-superficial");
    expect(sheet.title).toBe("Tensión Superficial");
    expect(sheet.kind).toBe("obra");
    expect(sheet.yearLabel).toBe("2025-2026");
    expect(sheet.entity).toBe("Compañía Liquén");
    expect(sheet.credits).toEqual([
      { role: "Dirección artística y coreografía", person: "Kattya Soto" },
    ]);
    expect(sheet.macarenaRoles).toEqual(["Dirección de arte"]);
    expect(sheet.duration).toBe("42 minutos");
    expect(sheet.status).toBe("premiered");
    expect(sheet.summary).toBe("Primer párrafo.\n\nSegundo párrafo.");
    expect(sheet.artDirectionNote).toBe("El agua como principio de cambio.");
    expect(sheet.cast).toEqual(["Macarena Almeida"]);
  });

  it("falls back to obra and non-premiered for unknown or empty values", () => {
    const [sheet] = toScenicSheets([
      doc({ kind: "instalacion", premiered: null, yearLabel: null, year: 2024, entity: "  " }),
    ]);

    expect(sheet.kind).toBe("obra");
    expect(sheet.status).toBe("none");
    expect(sheet.yearLabel).toBe("2024");
    expect(sheet.entity).toBeNull();
  });

  it("drops documents without a slug or title", () => {
    expect(toScenicSheets([doc({ slug: null }), doc({ title: "" })])).toEqual([]);
  });
});

describe("getScenicSheets and getScenicSheetBySlug", () => {
  it("serves the sheets edited in Sanity", async () => {
    const sheets = await getScenicSheets(loader([doc({ title: "Obra editada" })]));

    expect(sheets.map((work) => work.title)).toEqual(["Obra editada"]);
  });

  it("falls back to the approved static works when empty or unreachable", async () => {
    expect(await getScenicSheets(loader([]))).toBe(staticWorks);
    expect(await getScenicSheets(failing)).toBe(staticWorks);
    expect(staticWorks).toHaveLength(6);
  });

  it("finds a sheet by slug and returns null for an unknown slug", async () => {
    expect((await getScenicSheetBySlug("tension-superficial", loader([doc()])))?.title).toBe(
      "Tensión Superficial",
    );
    expect(await getScenicSheetBySlug("no-existe", failing)).toBeNull();
  });
});

describe("landing works refreshed with the sheets", () => {
  it("recomputes the intro paragraphs and keeps the presentation", () => {
    const [refreshed] = refreshFeaturedWorks(
      toScenicSheets([doc({ title: "Tensión (editada)" })]),
    );

    expect(refreshed.work.title).toBe("Tensión (editada)");
    expect(refreshed.intro).toEqual(["Primer párrafo.", "Segundo párrafo."]);
    expect(refreshed.cover).toEqual(featuredWorks[0].cover);
  });

  it("keeps the static intro when the sheet has no summary and leaves other works untouched", () => {
    const [tension, tres] = refreshFeaturedWorks(
      toScenicSheets([doc({ description: null })]),
    );
    const [staticTension, staticTres] = featuredWorks;

    expect(tension.intro).toEqual(staticTension.intro);
    expect(tres).toEqual(staticTres);
  });

  it("refreshes the title and period of the other works", () => {
    const refreshed = refreshOtherWorks(
      toScenicSheets([doc({ slug: "atlas", title: "Atlas (editado)", yearLabel: "2026" })]),
    );

    expect(refreshed.find((item) => item.slug === "atlas")).toMatchObject({
      title: "Atlas (editado)",
      period: "2026",
    });
    expect(refreshed).toHaveLength(otherWorks.length);
  });
});
