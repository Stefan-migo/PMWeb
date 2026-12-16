"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { Reveal } from "@/app/_components/shared/Reveal";
import { Glyph, GlyphPair } from "@/app/_components/shared/Glyph";
import { TattooFooter } from "@/app/_components/tattoo/TattooFooter";
import { TattooHeroCarousel } from "@/app/_components/tattoo/TattooHeroCarousel";
import { TattooLightbox } from "@/app/_components/tattoo/TattooLightbox";
import { TattooMark } from "@/app/_components/tattoo/TattooMark";
import { CopyLines } from "@/app/_components/tattoo/CopyLines";
import type { TattooCopy } from "@/app/_lib/tattoo/tattoo-copy";
import {
  availableDesigns,
  portfolioImages as localPortfolioImages,
  type AvailableDesign,
  type TattooImage,
} from "@/app/_lib/tattoo/designs";
import "./TatuajesPageV2.css";

/** The three photographs the approved hero rotates through, in its order. */
const HERO_ORDER = [1, 0, 3];
/** Gallery slots: two wide frames, one tall frame and a wide closing frame. */
const WORK_SLOTS = ["a", "b", "c", "d"];

const DEFAULT_QUOTE_STEPS = [
  { title: "Tu idea", text: "Una historia, un símbolo o una referencia visual. No necesitas tener todo resuelto." },
  { title: "El lugar y el tamaño", text: "Dónde te gustaría llevarlo y sus medidas aproximadas." },
  { title: "Lo creamos contigo", text: "Con esa información puedo orientarte sobre el diseño, el valor y la disponibilidad." },
];

const DEFAULT_CARE_POINTS = [
  "Lava suavemente",
  "Hidrata con una capa fina",
  "Evita sol, piscinas y fricción",
];

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/** The approved design captions a piece with its title, not with its alt text. */
function captionOf(image: TattooImage) {
  return image.title ?? image.alt;
}

type TatuajesPageV2Props = {
  portfolioImages?: TattooImage[];
  designs?: AvailableDesign[];
  copy?: TattooCopy | null;
};

export function TatuajesPageV2({
  portfolioImages = localPortfolioImages,
  designs = availableDesigns,
  copy = null,
}: TatuajesPageV2Props = {}) {
  const [expanded, setExpanded] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const heroImages = HERO_ORDER.map((position) => portfolioImages[position]).filter(
    (image): image is TattooImage => Boolean(image),
  );
  const heroOverride = copy?.heroImages ?? [];
  const heroSlides =
    heroOverride.length > 0
      ? heroOverride
      : heroImages.length === HERO_ORDER.length
        ? heroImages
        : portfolioImages.slice(0, 3);
  const quoteSteps = copy?.landingQuoteSteps?.length ? copy.landingQuoteSteps : DEFAULT_QUOTE_STEPS;
  const carePoints = copy?.landingCarePoints?.length ? copy.landingCarePoints : DEFAULT_CARE_POINTS;
  const featuredWorks = portfolioImages.slice(0, WORK_SLOTS.length);
  const moreWorks = portfolioImages.slice(WORK_SLOTS.length);
  const aboutImage = portfolioImages[5] ?? portfolioImages[0];
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  return (
    <div className="tatuajes-page-v2">
      <TattooHeroCarousel images={heroSlides} />

      <div className="tatuajes-page-v2__intro">
        <span className="tatuajes-page-v2__intro-claim">{copy?.landingIntroClaim || "Un trazo. Una historia. Tu piel."}</span>
        <TattooMark className="tatuajes-page-v2__intro-mark" />
        <p className="tatuajes-page-v2__intro-note">
          {copy?.landingIntroNote || "Diseños pensados para acompañarte por mucho tiempo."}
        </p>
      </div>

      <section id="portafolio" className="tatuajes-page-v2__section">
        <Reveal>
          <div className="tatuajes-page-v2__heading">
            <div>
              <p className="tatuajes-page-v2__eyebrow">{copy?.landingWorkEyebrow || "01 / Trabajo reciente"}</p>
              <h2>
                {copy?.landingWorkTitle || "El arte de"}
                <br />
                <em>{copy?.landingWorkTitleEm || "hacerlo tuyo."}</em>
              </h2>
            </div>
            <div className="tatuajes-page-v2__heading-aside">
              <p>
                <CopyLines
                  text={
                    copy?.landingWorkAside ||
                    "Botánica, fauna y universos personales.\nUn recorrido por mis últimos trabajos."
                  }
                />
              </p>
              <Link className="tatuajes-page-v2__text-link" href="/tatuajes/portafolio">
                <GlyphPair kind="up-right">{copy?.landingWorkCta || "Ver portafolio completo"}</GlyphPair>
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="tatuajes-page-v2__gallery">
          {featuredWorks.map((image, index) => (
            <Reveal
              key={image.src}
              className={`tatuajes-page-v2__work tatuajes-page-v2__work--${WORK_SLOTS[index]}`}
              delay={index * 0.07}
            >
              <button
                type="button"
                className="tatuajes-page-v2__work-button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Ver ${captionOf(image)}`}
              >
                <span className="tatuajes-page-v2__photo">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 700px) 92vw, 60vw"
                    className="tatuajes-page-v2__photo-image"
                  />
                  <span className="tatuajes-page-v2__expand" aria-hidden="true">
                    <Glyph kind="up-right" />
                  </span>
                </span>
                <span className="tatuajes-page-v2__caption">
                  <span>{captionOf(image)}</span>
                  <small>{pad(index + 1)} / Tatuaje</small>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <div className="tatuajes-page-v2__more" id="tatuajes-more-gallery" hidden={!expanded}>
          {moreWorks.map((image, position) => {
            const index = WORK_SLOTS.length + position;

            return (
              <button
                key={image.src}
                type="button"
                className="tatuajes-page-v2__work-button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Ver ${captionOf(image)}`}
              >
                <span className="tatuajes-page-v2__photo">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 700px) 45vw, 24vw"
                    className="tatuajes-page-v2__photo-image"
                  />
                  <span className="tatuajes-page-v2__expand" aria-hidden="true">
                    <Glyph kind="up-right" />
                  </span>
                </span>
                <span className="tatuajes-page-v2__caption">
                  <span>{captionOf(image)}</span>
                  <small>{pad(index + 1)} / Tatuaje</small>
                </span>
              </button>
            );
          })}
        </div>

        <div className="tatuajes-page-v2__gallery-footer">
          <span>{copy?.landingWorkFooter || "Una selección de mi trabajo"}</span>
          {moreWorks.length > 0 ? (
            <button
              type="button"
              className="tatuajes-page-v2__text-link tatuajes-page-v2__more-button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              aria-controls="tatuajes-more-gallery"
            >
              {expanded
                ? copy?.landingWorkLess || "Ver menos"
                : copy?.landingWorkMore || "Ver más tatuajes"}{" "}
              <span aria-hidden="true">{expanded ? "−" : "＋"}</span>
            </button>
          ) : null}
        </div>
      </section>

      <section id="disenos-disponibles" className="tatuajes-page-v2__section tatuajes-page-v2__designs">
        <Reveal>
          <div className="tatuajes-page-v2__heading">
            <div>
              <p className="tatuajes-page-v2__eyebrow">{copy?.landingDesignsEyebrow || "02 / Piezas para elegir"}</p>
              <h2>
                {copy?.landingDesignsTitle || "Una idea esperando"}
                <br />
                <em>{copy?.landingDesignsTitleEm || "encontrarte."}</em>
              </h2>
            </div>
            <div className="tatuajes-page-v2__heading-aside">
              <p>
                <CopyLines
                  text={
                    copy?.landingDesignsAside ||
                    "Explora ideas listas para llevar a tu piel\no adaptar contigo."
                  }
                />
              </p>
              <Link
                className="tatuajes-page-v2__text-link"
                href="/tatuajes/disenos-disponibles"
              >
                <GlyphPair kind="up-right">{copy?.landingDesignsCta || "Ver diseños disponibles"}</GlyphPair>
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="tatuajes-page-v2__design-grid">
          {designs.map((design, index) => (
            <Reveal key={design.id} delay={index * 0.08}>
              <Link
                className="tatuajes-page-v2__design-card"
                href="/tatuajes/disenos-disponibles"
              >
                <div className="tatuajes-page-v2__design-image">
                  <Image
                    src={design.src}
                    alt={design.alt}
                    fill
                    sizes="(max-width: 700px) 78vw, 33vw"
                    className="tatuajes-page-v2__design-photo"
                  />
                  <span className="tatuajes-page-v2__design-index">{pad(index + 1)}</span>
                </div>
                <div className="tatuajes-page-v2__design-label">
                  <h3>{design.name}</h3>
                  <span aria-hidden="true"><Glyph kind="up-right" /></span>
                </div>
                <p className="tatuajes-page-v2__design-detail">{design.detail}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="sobre-mi" className="tatuajes-page-v2__section tatuajes-page-v2__about">
        <Reveal className="tatuajes-page-v2__about-visual">
          <span className="tatuajes-page-v2__about-image">
            {aboutImage ? (
              <Image
                src={aboutImage.src}
                alt={aboutImage.alt}
                fill
                sizes="(max-width: 700px) 92vw, 45vw"
                className="tatuajes-page-v2__photo-image"
              />
            ) : null}
          </span>
          <span className="tatuajes-page-v2__stamp">
            Pájaro Maca
            <br />
            Arte en la piel
            <br />
            <TattooMark tone="dark" className="tatuajes-page-v2__stamp-mark" />
          </span>
        </Reveal>

        <Reveal className="tatuajes-page-v2__about-copy" delay={0.12} direction="right">
          <div>
            <p className="tatuajes-page-v2__eyebrow">{copy?.landingAboutEyebrow || "03 / Sobre mí"}</p>
            <h2>
              {copy?.landingAboutTitle || "Una colaboración"}
              <br />
              <em>{copy?.landingAboutTitleEm || "en la piel."}</em>
            </h2>
            <p className="tatuajes-page-v2__body-text">
              {copy?.landingAboutText1 ||
                "Soy tatuadora y artista visual. Creo diseños personalizados que convierten historias, símbolos e intuiciones en piezas únicas."}
            </p>
            <p className="tatuajes-page-v2__body-text">
              {copy?.landingAboutText2 ||
                "Cada sesión comienza escuchando tu idea. Juntos definimos el lenguaje visual, la ubicación y el tamaño para que el resultado se sienta verdaderamente tuyo."}
            </p>
            <a
              className="tatuajes-page-v2__text-link"
              href="https://instagram.com/pajaro_maca"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GlyphPair kind="up-right">{copy?.landingAboutCta || "Conoce mi universo"}</GlyphPair>
            </a>
            <p className="tatuajes-page-v2__location">
              <span className="tatuajes-page-v2__dot" aria-hidden="true" />
              {copy?.landingAboutLocation || "Villarrica, Chile"}
            </p>
          </div>
        </Reveal>
      </section>

      <section id="cotizar" className="tatuajes-page-v2__section tatuajes-page-v2__quote">
        <Reveal className="tatuajes-page-v2__quote-heading">
          <div>
            <p className="tatuajes-page-v2__eyebrow">{copy?.landingQuoteEyebrow || "04 / Tu idea, el primer paso"}</p>
            <h2>
              {copy?.landingQuoteTitle || "Todo empieza"}
              <br />
              {copy?.landingQuoteTitleEm ? (
                <em>{copy.landingQuoteTitleEm}</em>
              ) : (
                <>
                  con un <em>«¿y si…?»</em>
                </>
              )}
            </h2>
            <p className="tatuajes-page-v2__body-text">
              <CopyLines
                text={
                  copy?.landingQuoteText || "Cuéntame qué tienes en mente.\nLe damos forma, juntos."
                }
              />
            </p>
            <Link className="tatuajes-page-v2__button" href="/tatuajes/cotizar">
              <GlyphPair kind="up-right">{copy?.landingQuoteCta || "Solicitar cotización"}</GlyphPair>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="tatuajes-page-v2__quote-steps">
            {quoteSteps.map((step, index) => (
              <div key={step.title}>
                <span>{pad(index + 1)}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
                <b aria-hidden="true"><Glyph kind="up-right" /></b>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="cuidados" className="tatuajes-page-v2__section tatuajes-page-v2__care">
        <Reveal className="tatuajes-page-v2__care-symbol">
          <TattooMark className="tatuajes-page-v2__care-mark" />
        </Reveal>

        <Reveal className="tatuajes-page-v2__care-copy" delay={0.08}>
          <div>
            <p className="tatuajes-page-v2__eyebrow">{copy?.landingCareEyebrow || "05 / Después de la sesión"}</p>
            <h2>
              {copy?.landingCareTitle || "El cuidado también"}
              <br />
              es parte del <em>{copy?.landingCareTitleEm || "arte."}</em>
            </h2>
            <p className="tatuajes-page-v2__body-text">
              {copy?.landingCareText ||
                "Cuida tu tatuaje desde el primer día. La guía completa te acompaña paso a paso durante la cicatrización."}
            </p>
            <Link className="tatuajes-page-v2__text-link" href="/tatuajes/cuidados">
              <GlyphPair kind="up-right">{copy?.landingCareCta || "Leer guía de cuidados"}</GlyphPair>
            </Link>
          </div>
        </Reveal>

        <Reveal className="tatuajes-page-v2__care-points" delay={0.16} direction="right">
          <>
            {carePoints.map((point, index) => (
              <span key={point}>
                <i>{pad(index + 1)}</i> <b>{point}</b>
              </span>
            ))}
          </>
        </Reveal>
      </section>

      <TattooFooter variant="landing" />

      <TattooLightbox
        items={portfolioImages}
        index={lightboxIndex}
        onChange={setLightboxIndex}
        onClose={closeLightbox}
      />
    </div>
  );
}

export default TatuajesPageV2;
