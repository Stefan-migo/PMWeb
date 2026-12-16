import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

const ci = readFileSync(path.resolve(process.cwd(), ".github/workflows/ci.yml"), "utf8");

describe("CI environment for the Sanity migration", () => {
  it("no longer references retired Supabase or R2 variables", () => {
    expect(ci).not.toMatch(/SUPABASE|NEXT_PUBLIC_R2_PUBLIC_URL/);
  });

  it("provides the Sanity public triple to build and e2e steps", () => {
    for (const name of ["TypeScript check", "Build", "Build Next.js", "Run E2E tests"]) {
      const start = ci.indexOf(`name: ${name}`);
      expect(start).toBeGreaterThan(-1);
      const block = ci.slice(start, start + 800);
      expect(block).toContain("NEXT_PUBLIC_SANITY_PROJECT_ID");
      expect(block).toContain("NEXT_PUBLIC_SANITY_DATASET");
      expect(block).toContain("NEXT_PUBLIC_SANITY_API_VERSION");
    }
  });

  it("has no empty env blocks", () => {
    const lines = ci.split("\n");
    lines.forEach((line, index) => {
      const match = line.match(/^(\s+)env:\s*$/);
      if (!match) return;
      const indent = match[1].length;
      const next = lines[index + 1] ?? "";
      const nextIndent = next.match(/^\s*/)![0].length;
      expect(
        next.trim().length > 0 && nextIndent > indent,
        `empty env block at .github/workflows/ci.yml:${index + 1}`,
      ).toBe(true);
    });
  });
});
