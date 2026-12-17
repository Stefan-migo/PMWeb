"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { AvailableDesign } from "@/app/_lib/tattoo/designs";
import type { TattooDesignsCopy } from "@/app/_lib/tattoo/tattoo-copy";
import { Glyph, GlyphPair } from "@/app/_components/shared/Glyph";
import { TattooBreadcrumb, TattooPageCta, TattooPageIntro } from "@/app/_components/tattoo/TattooSubpage";
import "./DisenosPage.css";

type Filter = "todos" | "disponible" | "reservado";

type DisenosPageProps = {
  designs: AvailableDesign[];
  copy?: TattooDesignsCopy | null;
};

const DEFAULT_PROCESS_STEPS = [
  { title: "Elige una pieza", text: "Escríbeme indicando el nombre del diseño que te interesa." },
  { title: "Ajustamos los detalles", text: "Conversamos sobre ubicación, tamaño y cualquier adaptación." },
  { title: "Confirmamos tu fecha", text: "Con el diseño listo, coordinamos la sesión y la reserva." },
];

function consultationHref(design: AvailableDesign): string {
  const params = new URLSearchParams({ diseno: design.name });
  if (design.status === "Reservado") params.set("variacion", "1");
  return `/tatuajes/cotizar?${params.toString()}`;
}

function Availability({ status }: { status: AvailableDesign["status"] }) {
  return (
    <span className={`dp-availability${status === "Reservado" ? " reservado" : ""}`}>
      <i aria-hidden="true" />
      {status}
    </span>
  );
}

export function DisenosPage({ designs, copy = null }: DisenosPageProps) {
  const processSteps = copy?.designsProcessSteps?.length
    ? copy.designsProcessSteps
    : DEFAULT_PROCESS_STEPS;
  const [filter, setFilter] = useState<Filter>("todos");
  const [selected, setSelected] = useState<AvailableDesign | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  const availableCount = designs.filter((design) => design.status === "Disponible").length;
  const reservedCount = designs.filter((design) => design.status === "Reservado").length;
  const counts: Record<Filter, number> = {
    todos: designs.length,
    disponible: availableCount,
    reservado: reservedCount,
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!selected || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [selected]);

  useEffect(() => () => {
    document.body.style.overflow = "";
  }, []);

  const closeDialog = () => {
    setSelected(null);
    openerRef.current?.focus();
  };

  const filters: { value: Filter; label: string }[] = [
    { value: "todos", label: "Todos" },
    { value: "disponible", label: "Disponibles" },
    { value: "reservado", label: "Reservados" },
  ];

  return (
    <div className="tattoo-subpage dp-page">
      <TattooBreadcrumb current="Diseños disponibles" />
      <TattooPageIntro
        eyebrow={copy?.designsEyebrow ?? "02 / DISEÑOS DISPONIBLES"}
        title={
          <>
            {copy?.designsTitle ?? "Una idea"}
            <br />
            <em>{copy?.designsTitleEm ?? "esperando encontrarte."}</em>
          </>
        }
        lead={
          copy?.designsLead ??
          "Explora piezas para llevar a tu piel. Si alguna ya está reservada, podemos conversar sobre una variación personalizada."
        }
        aside={
          <div className="dp-summary">
            <span>{String(availableCount).padStart(2, "0")}</span>
            <p>{copy?.designsAsideNote !== undefined ? <>{copy.designsAsideNote}</> : <>PIEZAS DISPONIBLES<br /><small>Consulta disponibilidad al reservar.</small></>}</p>
          </div>
        }
      />

      <section className="dp-catalog" aria-label="Catálogo de diseños disponibles">
        <div className="dp-toolbar">
          <div className="dp-filters" aria-label="Filtrar disponibilidad">
            {filters.map(({ value, label }) => (
              <button key={value} className="dp-filter" type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>
                {label} <small>{String(counts[value]).padStart(2, "0")}</small>
              </button>
            ))}
          </div>
          <span role="status">{String(counts[filter]).padStart(2, "0")} DISEÑOS</span>
        </div>

        <div className="dp-grid">
          {designs.map((design, index) => {
            const isAvailable = design.status === "Disponible";
            return (
              <article className="dp-piece" key={design.id} hidden={filter !== "todos" && (isAvailable ? filter !== "disponible" : filter !== "reservado")}>
                <button
                  className="dp-photo"
                  type="button"
                  aria-label={`Ver detalle de ${design.name}`}
                  onClick={(event) => {
                    openerRef.current = event.currentTarget;
                    setSelected(design);
                  }}
                >
                  <Image src={design.src} alt={design.alt} fill sizes="(max-width: 700px) 88vw, 30vw" />
                  <Availability status={design.status} />
                  <span className="dp-open" aria-hidden="true"><Glyph kind="up-right" /></span>
                </button>
                <div className="dp-meta">
                  <span className="dp-index">FLASH / {String(index + 1).padStart(2, "0")}</span>
                  <h2>{design.name}</h2>
                  <div className="dp-tags">{[design.style, design.size].filter((tag): tag is string => Boolean(tag)).map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <p>{design.detail}</p>
                  <Link className="tattoo-text-link" href={consultationHref(design)}>
                    <GlyphPair kind="up-right">{isAvailable ? "Consultar este diseño" : "Pedir una variación"}</GlyphPair>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <p className="dp-footnote">{copy?.designsFootnote ?? "Las imágenes muestran las piezas sobre piel como referencia de su composición."}</p>
      </section>

      <section className="dp-process">
        <div>
          <p className="tattoo-eyebrow">{copy?.designsProcessEyebrow ?? "DEL CATÁLOGO A TU PIEL"}</p>
          <h2>
            {copy?.designsProcessTitle ?? "Así lo"}
            <br />
            <em>{copy?.designsProcessTitleEm ?? "hacemos tuyo."}</em>
          </h2>
        </div>
        <ol className="dp-steps">
          {processSteps.map((step, index) => (
            <li key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <TattooPageCta
        eyebrow={copy?.designsCtaEyebrow ?? "¿ENCONTRASTE TU PIEZA?"}
        title={
          <>
            {copy?.designsCtaTitle ?? "Del papel a"}{" "}
            <em>{copy?.designsCtaTitleEm ?? "tu piel."}</em>
          </>
        }
        href="/tatuajes/cotizar"
        label={copy?.designsCtaLabel ?? "Consultar un diseño"}
      />

      <dialog
        ref={dialogRef}
        className="dp-dialog"
        aria-labelledby="dp-dialog-title"
        onClose={closeDialog}
      >
        {selected ? (
          <>
            <button className="dp-close" type="button" aria-label="Cerrar diseño" onClick={() => dialogRef.current?.close()}>✕</button>
            <div className="dp-dialog-image"><Image src={selected.src} alt={selected.alt} fill sizes="(max-width: 700px) 92vw, 55vw" /></div>
            <div className="dp-dialog-copy">
              <p className="tattoo-eyebrow">ELIGE TU PIEZA</p>
              <Availability status={selected.status} />
              <h2 id="dp-dialog-title">{selected.name}</h2>
              <p className="dp-description">{selected.detail}</p>
              <div className="dp-tags">{[selected.style, selected.size].filter((tag): tag is string => Boolean(tag)).map((tag) => <span key={tag}>{tag}</span>)}</div>
              <p className="dp-note">Conversemos sobre ubicación, tamaño y disponibilidad antes de confirmar tu reserva.</p>
              <Link className="tattoo-button" href={consultationHref(selected)}><GlyphPair kind="up-right">{selected.status === "Reservado" ? "Pedir una variación" : "Consultar diseño"}</GlyphPair></Link>
            </div>
          </>
        ) : null}
      </dialog>
    </div>
  );
}
