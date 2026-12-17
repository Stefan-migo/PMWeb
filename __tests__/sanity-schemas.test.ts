/**
 * Sanity schema contract.
 *
 * The artist edits arte, tatuajes and escénico from the Studio, so the three
 * document types must expose the fields the public pages read: texts, image
 * with alternative text, ordering and publish visibility.
 */
import { describe, it, expect } from "vitest";
import { schemaTypes } from "@/sanity/schemaTypes";

type SchemaField = {
  name: string;
  type: string;
  title?: string;
  description?: string;
  initialValue?: unknown;
  options?: { list?: unknown; hotspot?: boolean; accept?: string };
  of?: unknown[];
  fields?: SchemaField[];
  validation?: (rule: unknown) => unknown;
};

type SchemaDoc = {
  name: string;
  title?: string;
  type: string;
  fields: SchemaField[];
};

const docs = schemaTypes as unknown as SchemaDoc[];

const docByName = (name: string): SchemaDoc => {
  const doc = docs.find((candidate) => candidate.name === name);
  if (!doc) throw new Error(`Missing schema document: ${name}`);
  return doc;
};

const fieldOf = (docName: string, fieldName: string): SchemaField => {
  const field = docByName(docName).fields.find((candidate) => candidate.name === fieldName);
  if (!field) throw new Error(`Missing field ${docName}.${fieldName}`);
  return field;
};

/** Runs the field's validation callback against a recording Rule mock. */
const requiresValue = (field: SchemaField): boolean => {
  let required = false;
  const rule: unknown = new Proxy(function () {}, {
    get: (_target, prop) => () => {
      if (prop === "required") required = true;
      return rule;
    },
    apply: () => rule,
  });
  field.validation?.(rule);
  return required;
};

describe("Sanity schema types", () => {
  it("declares exactly the documents the artist curates", () => {
    expect(docs.map((doc) => doc.name).sort()).toEqual([
      "aftercareGuide",
      "arteGalleryCopy",
      "arteLanding",
      "arteSobreMi",
      "arteTienda",
      "arteWorkDetailCopy",
      "artwork",
      "pageContent",
      "quoteGuide",
      "scenicLanding",
      "scenicSheetCopy",
      "scenicWork",
      "tattoo",
      "tattooCotizar",
      "tattooCuidados",
      "tattooDesignsCopy",
      "tattooLanding",
      "tattooPortfolioCopy",
      "tattooSobreMi",
      "trajectory",
    ]);
    for (const doc of docs) expect(doc.type).toBe("document");
  });

  it("publishes every document only when isPublished is on", () => {
    for (const name of [
      "artwork",
      "tattoo",
      "arteLanding",
      "arteGalleryCopy",
      "arteWorkDetailCopy",
      "arteSobreMi",
      "arteTienda",
      "tattooLanding",
      "tattooPortfolioCopy",
      "tattooDesignsCopy",
      "tattooSobreMi",
      "tattooCuidados",
      "tattooCotizar",
      "scenicWork",
    ]) {
      const published = fieldOf(name, "isPublished");
      expect(published.type).toBe("boolean");
      expect(published.initialValue).toBe(true);
    }
  });

  it("orders every collection with sortOrder starting at zero", () => {
    for (const name of ["artwork", "tattoo", "scenicWork"]) {
      const order = fieldOf(name, "sortOrder");
      expect(order.type).toBe("number");
      expect(order.initialValue).toBe(0);
    }
  });

  it("gives each work a required title, slug and image with alternative text", () => {
    for (const name of ["artwork", "tattoo"]) {
      const title = fieldOf(name, "title");
      expect(title.type).toBe("string");
      expect(requiresValue(title)).toBe(true);

      const slug = fieldOf(name, "slug");
      expect(slug.type).toBe("slug");
      expect(requiresValue(slug)).toBe(true);

      const image = fieldOf(name, "image");
      expect(image.type).toBe("image");
      expect(image.options?.hotspot).toBe(true);
      expect(requiresValue(image)).toBe(true);

      const alt = image.fields?.find((candidate) => candidate.name === "alt");
      expect(alt?.type).toBe("string");
      expect(requiresValue(alt as SchemaField)).toBe(true);
    }
  });

  it("keeps the arte fields the gallery filters and captions read", () => {
    const category = fieldOf("artwork", "category");
    expect(category.type).toBe("string");
    expect(category.options?.list).toEqual([
      { title: "Cuerpo y naturaleza", value: "Cuerpo y naturaleza" },
      { title: "Fauna", value: "Fauna" },
      { title: "Símbolos", value: "Símbolos" },
    ]);
    expect(requiresValue(category)).toBe(true);

    expect(fieldOf("artwork", "medium").type).toBe("string");
    expect(fieldOf("artwork", "year").type).toBe("number");
    expect(fieldOf("artwork", "description").type).toBe("text");
    expect(fieldOf("artwork", "isFeatured").type).toBe("boolean");
  });

  it("models editable page copy as pageContent documents with sections", () => {
    const title = fieldOf("pageContent", "title");
    expect(title.type).toBe("string");
    expect(requiresValue(title)).toBe(true);

    const route = fieldOf("pageContent", "route");
    expect(route.type).toBe("string");
    expect(requiresValue(route)).toBe(true);

    const sections = fieldOf("pageContent", "sections");
    expect(sections.type).toBe("array");
    expect(sections.of).toHaveLength(1);

    const published = fieldOf("pageContent", "isPublished");
    expect(published.type).toBe("boolean");
    expect(published.initialValue).toBe(true);
  });

  it("lets a scenic work be an image or a video with an optional poster", () => {
    const title = fieldOf("scenicWork", "title");
    expect(title.type).toBe("string");
    expect(requiresValue(title)).toBe(true);

    expect(fieldOf("scenicWork", "slug").type).toBe("slug");
    expect(fieldOf("scenicWork", "image").type).toBe("image");
    expect(fieldOf("scenicWork", "poster").type).toBe("image");

    const video = fieldOf("scenicWork", "video");
    expect(video.type).toBe("file");
    expect(video.options?.accept).toBe("video/*");

    expect(fieldOf("scenicWork", "year").type).toBe("number");
    expect(fieldOf("scenicWork", "projectLabel").type).toBe("string");
    expect(fieldOf("scenicWork", "description").type).toBe("text");
  });
});

describe("Tattoo page documents", () => {
  it("gives the landing its hero images, about image and section copy", () => {
    for (const name of ["heroImages", "landingWorkTitle", "landingWorkAside", "landingQuoteSteps"]) {
      expect(fieldOf("tattooLanding", name)).toBeDefined();
    }
    expect(fieldOf("tattooLanding", "heroImages").type).toBe("array");
    expect(fieldOf("tattooLanding", "landingAboutImage").type).toBe("image");
  });

  it("gives each auxiliary page its own copy document", () => {
    for (const name of ["portfolioTitle", "portfolioLead", "portfolioCtaLabel"]) {
      expect(fieldOf("tattooPortfolioCopy", name)).toBeDefined();
    }
    for (const name of ["designsTitle", "designsLead", "designsProcessSteps"]) {
      expect(fieldOf("tattooDesignsCopy", name)).toBeDefined();
    }
    for (const name of ["careTitle", "careLead", "careSignalsNormalItems"]) {
      expect(fieldOf("tattooCuidados", name)).toBeDefined();
    }
    for (const name of ["quoteTitle", "quoteLead", "quoteFaqEyebrow"]) {
      expect(fieldOf("tattooCotizar", name)).toBeDefined();
    }
  });

  it("gives Sobre mí its story, image, universe styles and CTA", () => {
    expect(fieldOf("tattooSobreMi", "aboutStory").type).toBe("array");
    expect(fieldOf("tattooSobreMi", "aboutImage").type).toBe("image");
    expect(fieldOf("tattooSobreMi", "universeStyles").type).toBe("array");
    for (const name of ["aboutTitle", "aboutCtaEyebrow", "aboutCtaLabel"]) {
      expect(fieldOf("tattooSobreMi", name)).toBeDefined();
    }
  });
});

describe("Arte page documents", () => {
  it("gives the landing hero images, about image and section copy", () => {
    expect(fieldOf("arteLanding", "heroImages").type).toBe("array");
    expect(fieldOf("arteLanding", "miradaImage").type).toBe("image");
    for (const name of ["heroTitle", "galleryTitle", "miradaTitle", "contactTitle"]) {
      expect(fieldOf("arteLanding", name)).toBeDefined();
    }
  });

  it("gives the gallery, detail, about and shop their copy", () => {
    expect(fieldOf("arteGalleryCopy", "pageTitle")).toBeDefined();
    expect(fieldOf("arteWorkDetailCopy", "relatedHeading")).toBeDefined();
    expect(fieldOf("arteSobreMi", "statementBody").type).toBe("array");
    expect(fieldOf("arteSobreMi", "image").type).toBe("image");
    expect(fieldOf("arteTienda", "products").type).toBe("array");
    expect(fieldOf("arteTienda", "shippingParagraphs").type).toBe("array");
  });

  it("adds the page copy fields to the trajectory document", () => {
    for (const name of ["pageEyebrow", "pageTitle", "pageLead", "ctaAboutLabel"]) {
      expect(fieldOf("trajectory", name)).toBeDefined();
    }
  });
});

describe("Copy visibility toggles", () => {
  it("adds a Mostrar toggle after each copy field in every area", () => {
    for (const [doc, toggle] of [
      ["tattooLanding", "showLandingWorkEyebrow"],
      ["tattooPortfolioCopy", "showPortfolioLead"],
      ["tattooSobreMi", "showAboutTitle"],
      ["scenicLanding", "showWorksHeading"],
      ["scenicSheetCopy", "showBackLabel"],
      ["arteLanding", "showHeroTitle"],
      ["arteGalleryCopy", "showPageTitle"],
      ["arteSobreMi", "showPageLead"],
      ["arteTienda", "showPageTitle"],
      ["trajectory", "showPageLead"],
    ] as const) {
      const toggleField = fieldOf(doc, toggle);
      expect(toggleField.type).toBe("boolean");
      expect(toggleField.initialValue).toBe(true);
    }
  });
});
