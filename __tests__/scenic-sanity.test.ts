/**
 * Scenic media from Sanity.
 */
import { describe, expect, it } from "vitest";
import {
  getScenicWorks,
  toScenicWorks,
  type ScenicDocsLoader,
  type ScenicMediaDoc,
} from "@/app/_lib/queries/scenic";

const CDN = "https://cdn.sanity.io/images/q99vq6fn/production";

const doc = (overrides: Partial<ScenicMediaDoc> = {}): ScenicMediaDoc => ({
  id: "scenic-work-1",
  title: "Tensión Superficial",
  slug: "tension-superficial",
  description: "Obra",
  projectLabel: "Compañía Liquén",
  year: 2025,
  src: `${CDN}/a.webp`,
  alt: "Escena",
  videoUrl: null,
  posterUrl: null,
  ...overrides,
});

const loader = (docs: ScenicMediaDoc[]): ScenicDocsLoader => async () => docs;
const failing: ScenicDocsLoader = async () => {
  throw new Error("Sanity unreachable");
};

describe("toScenicWorks", () => {
  it("maps an image document to an image media item", () => {
    const [work] = toScenicWorks([doc()]);

    expect(work.media_kind).toBe("image");
    expect(work.media_url).toBe(`${CDN}/a.webp`);
    expect(work.poster_url).toBeNull();
    expect(work.project_label).toBe("Compañía Liquén");
    expect(work.year).toBe(2025);
    expect(work.is_published).toBe(true);
  });

  it("maps a video document with a poster", () => {
    const [work] = toScenicWorks([
      doc({ videoUrl: "https://cdn.sanity.io/files/q99vq6fn/production/v.mp4", posterUrl: `${CDN}/p.webp` }),
    ]);

    expect(work.media_kind).toBe("video");
    expect(work.media_url).toBe("https://cdn.sanity.io/files/q99vq6fn/production/v.mp4");
    expect(work.poster_url).toBe(`${CDN}/p.webp`);
    expect(work.thumbnail_path).toBe(`${CDN}/a.webp`);
  });

  it("uses the work image as poster when a video has none", () => {
    const [work] = toScenicWorks([doc({ videoUrl: "https://cdn.sanity.io/files/q99vq6fn/production/v.mp4" })]);

    expect(work.poster_url).toBe(`${CDN}/a.webp`);
  });

  it("drops documents without any media", () => {
    expect(toScenicWorks([doc({ src: null, videoUrl: null })])).toEqual([]);
  });
});

describe("getScenicWorks", () => {
  it("returns the published media", async () => {
    const works = await getScenicWorks(loader([doc()]));

    expect(works).toHaveLength(1);
  });

  it("returns an empty list when the dataset is empty or Sanity fails", async () => {
    expect(await getScenicWorks(loader([]))).toEqual([]);
    expect(await getScenicWorks(failing)).toEqual([]);
  });
});
