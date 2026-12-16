import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "../arte.module.css";
import { arteMiradaWork } from "@/app/_lib/arte/works";
import { getArteSobreMi } from "@/app/_lib/arte/arte-pages";
import { Glyph, GlyphPair } from "@/app/_components/shared/Glyph";

export const metadata: Metadata = {
  title: "Mi mirada — Arte",
  description:
    "Artist statement de Pájaro Maca: el color, la línea y lo simbólico como un mismo lenguaje.",
  openGraph: {
    title: "Mi mirada — Arte | PajaroMaca",
    description: "Artist statement. El color, la línea y lo simbólico.",
  },
};

const instagramUrl = "https://www.instagram.com/pajaro_maca/";

const fallbackParagraphs = [
  "Soy artista visual con una trayectoria dedicada a la exploración de formas y colores que conectan lo contemporáneo con lo tradicional.",
  "Mi trabajo ha sido exhibido en galerías y espacios culturales de Chile y Latinoamérica, buscando siempre crear piezas que generen reflexión y conexión con el espectador.",
];

export default async function MiMiradaPage() {
  // Copy and image edited in Sanity (arteSobreMi); the approved statement and
  // image below stay as the fallback when nothing is published.
  const copy = await getArteSobreMi().catch(() => null);
  const image = copy?.image ?? { src: arteMiradaWork.src, alt: arteMiradaWork.alt };
  const paragraphs = copy?.statementParagraphs.length
    ? copy.statementParagraphs
    : fallbackParagraphs;

  return (
    <div className={`${styles.page} ${styles.wrap}`}>
      <div className={styles.pageHead}>
        <span className={styles.eyebrow}>{copy?.eyebrow || "Mi mirada"}</span>
        <h1 className={styles.pageTitle}>
          {copy?.pageTitle || "Mi"} <em>{copy?.pageTitleEm || "mirada."}</em>
        </h1>
        <p className={styles.pageLead}>
          {copy?.pageLead ||
            "Artista visual. Trabajo el color, la línea y lo simbólico como un mismo lenguaje."}
        </p>
      </div>

      <section className={styles.profileGrid} aria-labelledby="statement">
        <Image
          className={styles.profileImage}
          src={image.src}
          alt={image.alt}
          width={arteMiradaWork.width}
          height={arteMiradaWork.height}
          sizes="(max-width: 620px) 90vw, 40vw"
          loading="lazy"
        />

        <div className={styles.prose}>
          <h2 className={styles.infoCardTitle} id="statement">
            {copy?.statementHeading || "Artist statement"}
          </h2>
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
          <a
            className={styles.textLink}
            href={copy?.instagramUrl || instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${copy?.instagramLabel || "@pajaro_maca"}`}
          >
            <GlyphPair kind="up-right">
              {copy?.instagramLabel || "@pajaro_maca"}
            </GlyphPair>
          </a>
        </div>
      </section>

      <div className={styles.ctaRow}>
        <Link className={styles.pill} href="/arte/trayectoria">
          {copy?.ctaPrimaryLabel || "Ver la trayectoria"}{" "}
          <Glyph kind="down-right" />
        </Link>
        <Link className={styles.textLink} href="/arte/galeria">
          <GlyphPair kind="up-right">
            {copy?.ctaSecondaryLabel || "Explorar las obras"}
          </GlyphPair>
        </Link>
      </div>
    </div>
  );
}
