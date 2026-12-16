/**
 * Arte content source over Sanity.
 *
 * The artist edits artworks in the Studio; the approved static catalogue is the
 * fallback whenever the dataset is empty or unreachable.
 */
import { describe, expect, it } from "vitest";
import {
  getArteWorkDetail,
  getArteWorkDetails,
  getArteWorkSlugs,
  getArteWorks,
  toArteWorks,
  type ArteWorkDoc,
} from "@/app/_lib/arte/arte-source";
import { arteWorks } from "@/app/_lib/arte/works";

const CDN = "https://cdn.sanity.io/images/q99vq6fn/production";

const doc = (overrides: Partial<ArteWorkDoc> = {}): ArteWorkDoc => ({
  title: "Obra de prueba",
  slug: "obra-de-prueba",
  category: "Fauna",
  medium: "Técnica mixta",
  year: 2025,
  description: "Una descripción",
  src: `${CDN}/a.webp`,
  alt: "Un jaguar fucsia",
  width: 1200,
  height: 1500,
  ...overrides,
});

const loader = (docs: ArteWorkDoc[]) => async () => docs;
const failing = async (): Promise<ArteWorkDoc[]> => {
  throw new Error("Sanity unreachable");
};

describe("toArteWorks", () => {
  it("maps documents to gallery works in query order with sequence codes", () => {
    const works = toArteWorks([
      doc({ slug: "primera", title: "Primera" }),
      doc({ slug: "segunda", title: "Segunda", category: "Símbolos" }),
    ]);

    expect(works.map((work) => work.code)).toEqual(["01", "02"]);
    expect(works.map((work) => work.id)).toEqual([1, 2]);
    expect(works.map((work) => work.title)).toEqual(["Primera", "Segunda"]);
    expect(works.map((work) => work.category)).toEqual(["Fauna", "Símbolos"]);
    expect(works[0].src).toBe(`${CDN}/a.webp`);
    expect(works[0].width).toBe(1200);
    expect(works[0].height).toBe(1500);
  });

  it("drops documents without an image URL or slug", () => {
    const works = toArteWorks([
      doc({ slug: "sin-imagen", src: null }),
      doc({ slug: "" }),
      doc({ slug: "valida" }),
    ]);

    expect(works).toHaveLength(1);
    expect(works[0].code).toBe("01");
  });

  it("defaults missing title, alt, category and dimensions", () => {
    const [work] = toArteWorks([
      doc({ title: null, alt: null, category: "Otra cosa", width: null, height: 0 }),
    ]);

    expect(work.title).toBe("Sin título");
    expect(work.alt).toBe("Sin título");
    expect(work.category).toBe("Cuerpo y naturaleza");
    expect(work.width).toBe(1600);
    expect(work.height).toBe(1800);
  });
});

describe("getArteWorks", () => {
  it("serves the works edited in Sanity when the dataset has content", async () => {
    const works = await getArteWorks(loader([doc({ title: "Obra editada" })]));

    expect(works).toHaveLength(1);
    expect(works[0].title).toBe("Obra editada");
  });

  it("falls back to the approved static catalogue when the dataset is empty", async () => {
    const works = await getArteWorks(loader([]));

    expect(works).toEqual(arteWorks);
    expect(works).toHaveLength(15);
  });

  it("falls back to the static catalogue when Sanity fails", async () => {
    const works = await getArteWorks(failing);

    expect(works).toEqual(arteWorks);
  });
});

describe("arte detail and slugs", () => {
  it("returns the detail of a slug with its editable fields", async () => {
    const detail = await getArteWorkDetail("obra-de-prueba", loader([doc()]));

    expect(detail?.slug).toBe("obra-de-prueba");
    expect(detail?.medium).toBe("Técnica mixta");
    expect(detail?.year).toBe(2025);
    expect(detail?.description).toBe("Una descripción");
  });

  it("returns null for an unknown slug or an unreachable dataset", async () => {
    expect(await getArteWorkDetail("no-existe", loader([doc()]))).toBeNull();
    expect(await getArteWorkDetail("obra-de-prueba", failing)).toBeNull();
  });

  it("lists the slugs that generate static detail pages", async () => {
    const slugs = await getArteWorkSlugs(
      loader([doc({ slug: "uno" }), doc({ slug: null }), doc({ slug: "dos" })]),
    );

    expect(slugs).toEqual(["uno", "dos"]);
    expect(await getArteWorkSlugs(failing)).toEqual([]);
  });

  it("excludes the current work from the related list source", async () => {
    const details = await getArteWorkDetails(
      loader([doc({ slug: "uno" }), doc({ slug: "dos" })]),
    );

    expect(details.map((work) => work.slug)).toEqual(["uno", "dos"]);
    expect(details.filter((work) => work.slug !== "uno")).toHaveLength(1);
  });
});
