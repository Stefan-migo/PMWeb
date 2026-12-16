/**
 * Editable page copy (pageContent documents).
 */
import { describe, expect, it } from "vitest";
import {
  getPageContent,
  toPageContent,
  toPlainParagraphs,
  type PageContentDoc,
  type PageContentLoader,
} from "@/app/_lib/pages/page-content";

const block = (text: string) => ({
  _type: "block",
  children: [{ _type: "span", text }],
});

const doc = (overrides: Partial<PageContentDoc> = {}): PageContentDoc => ({
  title: "Escénico",
  route: "escenico",
  sections: [
    {
      heading: "De las artes visuales al cuerpo en escena.",
      body: [block("Soy Macarena Almeida, Pájaro Maca."), block("Segundo párrafo.")],
      imageSrc: "https://cdn.sanity.io/images/q99vq6fn/production/a.webp",
      imageAlt: "Silueta iluminada",
    },
  ],
  ...overrides,
});

describe("toPlainParagraphs", () => {
  it("flattens portable text blocks into one string per paragraph", () => {
    expect(toPlainParagraphs([block(" Uno "), block("Dos")])).toEqual(["Uno", "Dos"]);
  });

  it("ignores empty blocks and non-array bodies", () => {
    expect(toPlainParagraphs([block(""), { _type: "block", children: [] }, null])).toEqual([]);
    expect(toPlainParagraphs("texto")).toEqual([]);
    expect(toPlainParagraphs(undefined)).toEqual([]);
  });
});

describe("toPageContent", () => {
  it("maps a pageContent document into sections with paragraphs and image", () => {
    const page = toPageContent(doc());

    expect(page?.route).toBe("escenico");
    expect(page?.title).toBe("Escénico");
    expect(page?.sections[0].heading).toBe("De las artes visuales al cuerpo en escena.");
    expect(page?.sections[0].paragraphs).toEqual([
      "Soy Macarena Almeida, Pájaro Maca.",
      "Segundo párrafo.",
    ]);
    expect(page?.sections[0].image).toEqual({
      src: "https://cdn.sanity.io/images/q99vq6fn/production/a.webp",
      alt: "Silueta iluminada",
    });
  });

  it("falls back to the heading as alt text when the image has none", () => {
    const page = toPageContent(
      doc({ sections: [{ heading: "Título", body: [block("Texto")], imageSrc: "https://cdn.sanity.io/a.webp" }] }),
    );

    expect(page?.sections[0].image?.alt).toBe("Título");
  });

  it("returns null when the document has no route or no sections", () => {
    expect(toPageContent(null)).toBeNull();
    expect(toPageContent(doc({ route: null }))).toBeNull();
    expect(toPageContent(doc({ sections: [] }))).toBeNull();
  });
});

describe("getPageContent", () => {
  const loader = (value: PageContentDoc | null): PageContentLoader => async () => value;
  const failing: PageContentLoader = async () => {
    throw new Error("Sanity unreachable");
  };

  it("returns the published content for a route", async () => {
    const page = await getPageContent("escenico", loader(doc()));

    expect(page?.sections).toHaveLength(1);
  });

  it("returns null when the route has no document", async () => {
    expect(await getPageContent("escenico", loader(null))).toBeNull();
  });

  it("returns null when Sanity fails", async () => {
    expect(await getPageContent("escenico", failing)).toBeNull();
  });
});
