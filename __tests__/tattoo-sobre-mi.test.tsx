import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import SobreMiPage from "../app/(tattoo)/tatuajes/sobre-mi/page";

// This suite pins the approved fallback copy: keep Sanity out of the unit run.
vi.mock("@/app/_lib/tattoo/tattoo-copy", () => ({ getTattooSobreMi: async () => null }));

/**
 * The page is an async server component: it awaits the editable copy from
 * Sanity and falls back to the approved static text when nothing is published.
 * In the unit environment Sanity is unreachable, so these assertions pin the
 * approved fallback.
 */
const renderPage = async () => render(await SobreMiPage());

describe("SobreMiPage", () => {
  it("tells the artist story under one heading", async () => {
    await renderPage();

    expect(screen.getByRole("heading", { level: 1, name: /Mi trazo.*Tu historia/ })).toBeInTheDocument();
    expect(screen.getByText(/Soy tatuadora/)).toBeInTheDocument();
    expect(screen.getByText(/Cada tatuaje es una colaboración/)).toBeInTheDocument();
  });

  it("lists the styles she works in", async () => {
    await renderPage();

    for (const style of ["Blackwork", "Dotwork", "Geométrico", "Neo-tradicional", "Linework"]) {
      expect(screen.getByRole("heading", { name: style })).toBeInTheDocument();
    }
  });

  it("publishes the studio data and the way to reach her", async () => {
    await renderPage();

    expect(screen.getByRole("heading", { name: "Villarrica, Chile" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Lunes a sábado" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /@pajaro_maca/ })).toHaveAttribute(
      "href",
      "https://instagram.com/pajaro_maca",
    );
  });

  it("repeats the monochrome mark instead of the old asterisk", async () => {
    const { container } = await renderPage();

    // The philosophy block plus the five styles carry the mark.
    expect(
      container.querySelectorAll('img[src*="pajaro-maca-silhouette-white"]').length,
    ).toBeGreaterThanOrEqual(6);
    expect(screen.queryByText("✳")).not.toBeInTheDocument();
  });
});
