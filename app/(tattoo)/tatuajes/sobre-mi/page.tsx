import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/app/_components/shared/Reveal";
import { PageSections } from "@/app/_components/shared/PageSections";
import { getTattooSobreMi } from "@/app/_lib/tattoo/tattoo-copy";
import { TattooMark } from "@/app/_components/tattoo/TattooMark";
import { TattooBreadcrumb, TattooPageCta } from "@/app/_components/tattoo/TattooSubpage";
import "./SobreMiPage.css";
import { Glyph } from "@/app/_components/shared/Glyph";

export const metadata: Metadata = {
  title: "Sobre mí",
  description: "Sobre mí · Pájaro Maca. Arte en la piel, Villarrica, Chile.",
};

const styles = ["Blackwork", "Dotwork", "Geométrico", "Neo-tradicional", "Linework"];

export default async function SobreMiPage() {
  // Copy edited in Sanity (pageContent route tatuajes/sobre-mi); the approved
  // text below stays as the fallback when nothing is published.
  const copy = await getTattooSobreMi().catch(() => null);
  const stylesList = copy?.universeStyles?.length ? copy.universeStyles : styles;
  const storyParagraphs = copy?.aboutStory;
  const storyHidden = Array.isArray(storyParagraphs) && storyParagraphs.length === 0;
  const story = storyParagraphs?.length
    ? [{ heading: "", paragraphs: storyParagraphs, image: null }]
    : null;

  return (
    <div className="tattoo-subpage tp-sobre-mi">
      <TattooBreadcrumb current="Sobre mí" />

      <section className="tp-sobre-mi__artist">
        <div className="tp-sobre-mi__image">
          <Image
            src={copy?.aboutImage?.src ?? "/design/tatuajes-redesign/tattoo-detail.webp"}
            alt={copy?.aboutImage?.alt ?? "Detalle de un tatuaje ornamental realizado por Pájaro Maca"}
            fill
            sizes="(max-width: 700px) 92vw, 50vw"
            className="tp-sobre-mi__image-photo"
          />
          <span className="tp-sobre-mi__image-label">
            {copy?.aboutImageLabel ?? "El detalle también cuenta una historia."}
          </span>
        </div>

        <Reveal className="tp-sobre-mi__story" delay={0.1}>
          <div>
            <p className="tattoo-eyebrow">{copy?.aboutEyebrow ?? "03 / Sobre mí"}</p>
            <h1>
              {copy?.aboutTitle ?? "Mi trazo."}
              <br />
              <em>{copy?.aboutTitleEm ?? "Tu historia."}</em>
            </h1>
            {story ? (
              <PageSections sections={story} />
            ) : storyHidden ? null : (
              <>
                <p className="tp-sobre-mi__opening">
                  Soy tatuadora
                  <br />
                  y artista visual.
                </p>
                <p className="tp-sobre-mi__text">
                  Mi pasión por el arte me llevó a especializarme en diseños personalizados que cuentan
                  historias únicas en la piel de cada persona.
                </p>
                <p className="tp-sobre-mi__text">
                  Cada tatuaje es una colaboración entre tú y yo. Me gusta conocer la historia detrás de
                  cada diseño antes de empezar a tatuar.
                </p>
              </>
            )}
            <a
              className="tattoo-text-link"
              href="https://instagram.com/pajaro_maca"
              target="_blank"
              rel="noopener noreferrer"
            >
              @pajaro_maca <Glyph kind="up-right" />
            </a>
          </div>
        </Reveal>
      </section>

      <section className="tp-sobre-mi__studio" aria-label="Datos del estudio">
        <div>
          <span>{copy?.aboutPlaceEyebrow ?? "01 / Dónde"}</span>
          <h2>{copy?.aboutPlaceTitle ?? "Villarrica, Chile"}</h2>
          <p>{copy?.aboutPlaceText ?? "Diseño personalizado, en el sur."}</p>
        </div>
        <div>
          <span>{copy?.aboutScheduleEyebrow ?? "02 / Cuándo"}</span>
          <h2>{copy?.aboutScheduleTitle ?? "Lunes a sábado"}</h2>
          <p>{copy?.aboutScheduleText ?? "10:00 — 19:00"}</p>
        </div>
        <Link href="/tatuajes/cotizar">
          <span>{copy?.aboutContactEyebrow ?? "03 / Conversemos"}</span>
          <h2>
            {copy?.aboutContactTitle ?? "Tu idea es el comienzo"} <Glyph kind="up-right" />
          </h2>
          <p>{copy?.aboutContactText ?? "Hablemos de tu próxima pieza."}</p>
        </Link>
      </section>

      <Reveal>
        <section className="tp-sobre-mi__philosophy">
          <p className="tattoo-eyebrow">
            {copy?.aboutPhilosophyEyebrow ?? "Una colaboración en la piel"}
          </p>
          <p className="tp-sobre-mi__quote">
            {copy?.aboutPhilosophyQuote ?? "Antes de dibujar,"}
            <br />
            <em>{copy?.aboutPhilosophyQuoteEm ?? "me gusta escuchar."}</em>
          </p>
          <TattooMark className="tp-sobre-mi__philosophy-mark" />
        </section>
      </Reveal>

      <section className="tp-sobre-mi__styles">
        <Reveal>
          <div>
            <p className="tattoo-eyebrow">
              {copy?.aboutStylesEyebrow ?? "Lenguajes que exploro"}
            </p>
            <h2>
              {copy?.aboutStylesTitle ?? "Un universo."}
              <br />
              <em>{copy?.aboutStylesTitleEm ?? "Muchos trazos."}</em>
            </h2>
            <p className="tp-sobre-mi__text">
              {copy?.aboutStylesText ?? "Cada idea encuentra su propio lenguaje visual."}
            </p>
            <Link className="tattoo-text-link" href="/tatuajes/portafolio">
              {copy?.aboutStylesCta ?? "Explorar mi trabajo"} <Glyph kind="up-right" />
            </Link>
          </div>
        </Reveal>

        <ol className="tp-sobre-mi__style-list">
          {stylesList.map((style, index) => (
            <li key={style}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{style}</h3>
              <TattooMark className="tp-sobre-mi__style-mark" />
            </li>
          ))}
        </ol>
      </section>

      <TattooPageCta
        eyebrow={copy?.aboutCtaEyebrow ?? "Una idea. Una conversación."}
        title={
          <>
            {copy?.aboutCtaTitle ?? "Lo creamos"}{" "}
            <em>{copy?.aboutCtaTitleEm ?? "juntos."}</em>
          </>
        }
        href="/tatuajes/cotizar"
        label={copy?.aboutCtaLabel ?? "Hablemos de tu idea"}
      />
    </div>
  );
}
