/**
 * Site configuration for the Sanity migration.
 *
 * next/image and the Content-Security-Policy must allow the Sanity asset CDN,
 * and the Studio must not inherit the Supabase auth gate that protects /admin.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import nextConfig from "@/next.config";

const csp = async (): Promise<string> => {
  const headers = await nextConfig.headers!();
  const header = headers[0]?.headers.find((entry) => entry.key === "Content-Security-Policy");
  if (!header) throw new Error("Content-Security-Policy header is missing");
  return header.value;
};

const directive = (policy: string, name: string): string => {
  const found = policy
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name} `));
  return found ?? "";
};

describe("Sanity in next.config.ts", () => {
  it("allows cdn.sanity.io in next/image remote patterns", () => {
    const patterns = nextConfig.images?.remotePatterns ?? [];
    expect(
      patterns.some(
        (pattern) =>
          pattern.hostname === "cdn.sanity.io" && pattern.protocol === "https",
      ),
    ).toBe(true);
  });

  it("allows the Sanity CDN in the CSP image and connection sources", async () => {
    const policy = await csp();

    expect(directive(policy, "img-src")).toContain("https://cdn.sanity.io");
    expect(directive(policy, "connect-src")).toContain("https://*.sanity.io");
  });

  it("keeps the existing media hosts and the self-only default", async () => {
    const policy = await csp();

    expect(directive(policy, "default-src")).toBe("default-src 'self'");
    expect(directive(policy, "media-src")).toContain("https://cdn.sanity.io");
    expect(directive(policy, "media-src")).toContain("blob:");
    expect(directive(policy, "img-src")).toContain("*.r2.dev");
    expect(directive(policy, "img-src")).toContain("*.supabase.co");
    expect(directive(policy, "connect-src")).toContain("https://*.r2.cloudflarestorage.com");
    expect(directive(policy, "frame-ancestors")).toBe("frame-ancestors 'none'");
  });
});

describe("Studio auth surface", () => {
  it("keeps the Supabase admin gate scoped to /admin so /studio stays reachable", () => {
    const middleware = readFileSync(path.resolve(process.cwd(), "middleware.ts"), "utf8");

    expect(middleware).toContain('matcher: ["/admin/:path*"]');
    expect(middleware).not.toContain("/studio");
  });
});
