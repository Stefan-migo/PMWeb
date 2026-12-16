/**
 * Sanity revalidation webhook.
 *
 * The secret travels in the query string; only a matching secret may expire
 * the tagged content fetches.
 */
import { describe, expect, it, vi, beforeEach } from "vitest";

const revalidateTag = vi.fn();

vi.mock("next/cache", () => ({ revalidateTag }));
vi.mock("@/sanity/env", () => ({ revalidateSecret: "s3cr3t" }));

const { POST } = await import("@/app/api/revalidate/route");

const post = (url: string, body: unknown) =>
  POST(new Request(url, { method: "POST", body: JSON.stringify(body) }));

describe("POST /api/revalidate", () => {
  beforeEach(() => revalidateTag.mockClear());

  it("rejects a request without the secret", async () => {
    const response = await post("http://localhost/api/revalidate", { _type: "artwork" });

    expect(response.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it("rejects a request with a wrong secret", async () => {
    const response = await post("http://localhost/api/revalidate?secret=nope", { _type: "artwork" });

    expect(response.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it("expires the artwork tag for an artwork document", async () => {
    const response = await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "artwork" });

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ revalidated: true, tag: "artwork" });
    expect(revalidateTag).toHaveBeenCalledWith("artwork", "max");
  });

  it("expires the tattoo tag for a tattoo document", async () => {
    const response = await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "tattoo" });

    expect(response.status).toBe(200);
    expect(revalidateTag).toHaveBeenCalledWith("tattoo", "max");
  });

  it("expires the pageContent and scenicWork tags", async () => {
    await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "pageContent" });
    await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "scenicWork" });
    await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "aftercareGuide" });
    await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "quoteGuide" });
    await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "trajectory" });
    await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "scenicLanding" });
    await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "scenicSheetCopy" });
    await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "tattooLanding" });
    await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "tattooPortfolioCopy" });
    await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "tattooDesignsCopy" });
    await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "tattooSobreMi" });
    await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "tattooCuidados" });
    await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "tattooCotizar" });

    expect(revalidateTag).toHaveBeenNthCalledWith(1, "pageContent", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(2, "scenicWork", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(3, "aftercareGuide", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(4, "quoteGuide", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(5, "trajectory", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(6, "scenicLanding", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(7, "scenicSheetCopy", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(8, "tattooLanding", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(9, "tattooPortfolioCopy", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(10, "tattooDesignsCopy", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(11, "tattooSobreMi", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(12, "tattooCuidados", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(13, "tattooCotizar", "max");
  });

  it("expires the arte page copy tags", async () => {
    for (const type of ["arteLanding", "arteGalleryCopy", "arteWorkDetailCopy", "arteSobreMi", "arteTienda"]) {
      await post(`http://localhost/api/revalidate?secret=s3cr3t`, { _type: type });
    }

    expect(revalidateTag).toHaveBeenNthCalledWith(1, "arteLanding", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(2, "arteGalleryCopy", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(3, "arteWorkDetailCopy", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(4, "arteSobreMi", "max");
    expect(revalidateTag).toHaveBeenNthCalledWith(5, "arteTienda", "max");
  });

  it("ignores document types that are not tagged yet", async () => {
    const response = await post("http://localhost/api/revalidate?secret=s3cr3t", { _type: "author" });

    expect(response.status).toBe(200);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it("rejects a body that is not JSON", async () => {
    const response = await POST(
      new Request("http://localhost/api/revalidate?secret=s3cr3t", { method: "POST", body: "not json" }),
    );

    expect(response.status).toBe(400);
    expect(revalidateTag).not.toHaveBeenCalled();
  });
});
