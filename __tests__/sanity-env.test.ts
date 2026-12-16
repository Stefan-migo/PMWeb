/**
 * Sanity environment contract.
 *
 * The public triple (projectId, dataset, apiVersion) drives the browser client
 * and the embedded Studio; a missing projectId must fail loudly instead of
 * shipping a site that silently reads nothing.
 */
import { describe, it, expect, afterEach, vi } from "vitest";

const ORIGINAL_ENV = { ...process.env };

describe("sanity/env", () => {
  afterEach(() => {
    process.env = { ...ORIGINAL_ENV };
    vi.resetModules();
  });

  it("reads projectId and dataset from the public NEXT_PUBLIC_ variables", async () => {
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = "q99vq6fn";
    process.env.NEXT_PUBLIC_SANITY_DATASET = "production";
    delete process.env.NEXT_PUBLIC_SANITY_API_VERSION;

    const env = await import("@/sanity/env");

    expect(env.projectId).toBe("q99vq6fn");
    expect(env.dataset).toBe("production");
    expect(env.apiVersion).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("uses NEXT_PUBLIC_SANITY_API_VERSION when it is set", async () => {
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = "q99vq6fn";
    process.env.NEXT_PUBLIC_SANITY_DATASET = "production";
    process.env.NEXT_PUBLIC_SANITY_API_VERSION = "2026-01-01";

    const env = await import("@/sanity/env");

    expect(env.apiVersion).toBe("2026-01-01");
  });

  it("names the missing variable when NEXT_PUBLIC_SANITY_PROJECT_ID is absent", async () => {
    delete process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    process.env.NEXT_PUBLIC_SANITY_DATASET = "production";

    await expect(import("@/sanity/env")).rejects.toThrow(/NEXT_PUBLIC_SANITY_PROJECT_ID/);
  });

  it("keeps the revalidation secret optional and server-side only", async () => {
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = "q99vq6fn";
    process.env.NEXT_PUBLIC_SANITY_DATASET = "production";
    delete process.env.SANITY_REVALIDATE_SECRET;

    const env = await import("@/sanity/env");

    expect(env.revalidateSecret).toBeUndefined();
  });
});
