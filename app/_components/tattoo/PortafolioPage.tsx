"use client";

import { useMemo, useState } from "react";
import type { Tattoo } from "@/app/_lib/queries/tattoos";
import { GlyphPair } from "@/app/_components/shared/Glyph";
import type { TattooImage } from "@/app/_lib/tattoo/designs";
import { collectStyles, filterByStyle } from "@/app/_lib/tattoo/portfolio-filter";
import { TattooBreadcrumb, TattooPageCta, TattooPageIntro } from "@/app/_components/tattoo/TattooSubpage";
import { TattooMark } from "@/app/_components/tattoo/TattooMark";
import { TattooLightbox } from "@/app/_components/tattoo/TattooLightbox";
import { CopyLines } from "@/app/_components/tattoo/CopyLines";
import type { TattooPortfolioCopy } from "@/app/_lib/tattoo/tattoo-copy";
import { PortfolioGallery } from "@/app/_components/tattoo/PortfolioGallery";
import "@/app/_components/tattoo/PortafolioPage.css";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function PortafolioPage({ records, copy = null }: { records: Tattoo[]; copy?: TattooPortfolioCopy | null }) {
  const items = useMemo<TattooImage[]>(
    () => records.map((record) => ({
      src: record.image_path,
      alt: record.title,
      title: record.title,
      style: record.style ?? undefined,
      tags: record.tags,
    })),
    [records],
  );
  const styles = useMemo(() => collectStyles(items), [items]);
  const [activeStyle, setActiveStyle] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const visible = useMemo(() => filterByStyle(items, activeStyle), [items, activeStyle]);

  return (
    <div className="tp-portafolio tattoo-subpage">
      <TattooBreadcrumb current="Portafolio" />
      <TattooPageIntro
        eyebrow={copy?.portfolioEyebrow || "01 / TRABAJO EN PIEL"}
        title={
          <>
            {copy?.portfolioTitle || "Portafolio"}
            <br />
            <em>{copy?.portfolioTitleEm || "en la piel."}</em>
          </>
        }
        lead={
          copy?.portfolioLead ||
          "Cada pieza es única, creada especialmente para cada persona. Un recorrido por historias que encontraron su forma."
        }
        aside={
          <>
            <TattooMark tone="light" />
            <p>
              <CopyLines
                text={copy?.portfolioAside || "UN TRAZO.\nUNA HISTORIA.\nTU PIEL."}
              />
            </p>
          </>
        }
      />

      <section className="tp-collection" aria-label="Galería de tatuajes">
        <div className="tp-toolbar">
          {styles.length > 0 ? (
            <div className="tp-filters" role="group" aria-label="Filtrar tatuajes">
              {[null, ...styles].map((style) => (
                <button
                  key={style ?? "todos"}
                  type="button"
                  className="tp-filter-button"
                  aria-pressed={activeStyle === style}
                  onClick={() => setActiveStyle(style)}
                >
                  {style ?? "Todos"}
                </button>
              ))}
            </div>
          ) : null}
          <span className="tp-result-count" role="status">
            {pad(visible.length)} {visible.length === 1 ? "TRABAJO" : "TRABAJOS"}
          </span>
        </div>

        <PortfolioGallery items={visible} allItems={items} onOpen={setLightboxIndex} />

        <div className="tp-gallery-end">
          <span>{copy?.portfolioEndCaption || "HASTA AQUÍ, UNA PEQUEÑA SELECCIÓN."}</span>
          <a className="tattoo-text-link" href="https://instagram.com/pajaro_maca" target="_blank" rel="noopener noreferrer">
            <GlyphPair kind="up-right">{copy?.portfolioIgCta || "Más en Instagram"}</GlyphPair>
          </a>
        </div>
      </section>

      <TattooPageCta
        eyebrow={copy?.portfolioCtaEyebrow || "TU HISTORIA TODAVÍA NO ESTÁ AQUÍ"}
        title={
          <>
            {copy?.portfolioCtaTitle || "Hagámosle"}{" "}
            <em>{copy?.portfolioCtaTitleEm || "un lugar."}</em>
          </>
        }
        href="/tatuajes/cotizar"
        label={copy?.portfolioCtaLabel || "Hablemos de tu idea"}
      />

      <TattooLightbox
        items={visible}
        index={lightboxIndex}
        onChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}
