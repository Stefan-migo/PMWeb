import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./arte.module.css";
import { ArteGallery } from "./arte-gallery";
import { ArteHero } from "./arte-hero";
import { ArteReveal } from "./arte-reveal";
import { Glyph, GlyphPair } from "@/app/_components/shared/Glyph";
import { getArteWorks } from "@/app/_lib/arte/arte-source";
import { getArteLanding, getArteGalleryCopy } from "@/app/_lib/arte/arte-pages";
import { CopyLines } from "@/app/_components/shared/CopyLines";
import { arteMiradaWork } from "@/app/_lib/arte/works";

export const metadata: Metadata = {
  title: "Arte",
  description:
    "El universo visual de Pájaro Maca. Una selección de ilustraciones donde se encuentran cuerpo, naturaleza y color.",
  openGraph: {
    title: "Arte | PajaroMaca",
    description:
      "El universo visual de Pájaro Maca. Ilustraciones donde se encuentran cuerpo, naturaleza y color.",
  },
};

const instagramUrl = "https://www.instagram.com/pajaro_maca/";

/**
 * Art landing, ported from the approved reference package. The header and
 * footer live in the section layout, so this page starts at the hero.
 */
export default async function ArtePage() {
  const [works, copy, galleryCopy] = await Promise.all([
    getArteWorks(),
    getArteLanding().catch(() => null),
    getArteGalleryCopy().catch(() => null),
  ]);

  return (
    <>
      <ArteHero slides={copy?.heroImages} copy={copy} />

      <ArteReveal direction="none" duration={1.1} amount={0.3}>
        <div className={styles.strip} aria-hidden="true">
          {copy?.stripWord1 ?? "Lo natural"} <span className={styles.stripMark} />{" "}
          {copy?.stripWord2 ?? "Lo sensible"} <span className={styles.stripMark} />{" "}
          {copy?.stripWord3 ?? "Lo imaginado"}
        </div>
      </ArteReveal>

      <section className={`${styles.section} ${styles.wrap} ${styles.anchor}`} id="galeria">
        <div className={styles.sectionHead}>
          <ArteReveal>
            <span className={styles.eyebrow}>
              {copy?.galleryEyebrow ?? "01 / Obra visual"}
            </span>
            <h2 className={styles.sectionTitle}>
              {copy?.galleryTitle ?? "Un mundo para"}
              <br />
              <em>{copy?.galleryTitleEm ?? "mirar de cerca."}</em>
            </h2>
          </ArteReveal>
          <ArteReveal delay={0.12}>
            <p className={styles.intro}>
              <CopyLines
                text={
                  copy?.galleryIntro ??
                  "Recorre las obras a tu ritmo.\nAbre cada imagen para verla completa\ny descubrir sus detalles."
                }
              />
            </p>
          </ArteReveal>
        </div>

        <ArteGallery works={works} copy={galleryCopy} />
      </section>

      <section className={`${styles.section} ${styles.mirada} ${styles.anchor}`} id="mirada">
        <div className={`${styles.wrap} ${styles.miradaGrid}`}>
          <ArteReveal className={styles.miradaPicture} direction="left" amount={0.25}>
            <Image
              className={styles.miradaImage}
              src={copy?.miradaImage?.src ?? arteMiradaWork.src}
              alt={copy?.miradaImage?.alt ?? arteMiradaWork.alt}
              width={arteMiradaWork.width}
              height={arteMiradaWork.height}
              sizes="(max-width: 620px) 80vw, 40vw"
              loading="lazy"
            />
          </ArteReveal>

          <ArteReveal className={styles.miradaText} delay={0.12} amount={0.25}>
            <span className={styles.eyebrow}>
              {copy?.miradaEyebrow ?? "02 / Una mirada, muchos lenguajes"}
            </span>
            <h2 className={styles.sectionTitle}>
              {copy?.miradaTitle ?? "Entre el cuerpo"}
              <br />y lo <em>{copy?.miradaTitleEm ?? "silvestre."}</em>
            </h2>
            <p className={styles.miradaBody}>
              {copy?.miradaParagraph1 ??
                "En este universo visual, los cuerpos se entrelazan con hojas, animales y símbolos. El color transforma lo familiar: una gallina, un gesto o una figura humana se abren a otras posibilidades."}
            </p>
            <p className={styles.miradaBody}>
              {copy?.miradaParagraph2 ??
                "La línea reúne estas imágenes como un hilo común. A veces intensa y vibrante; otras, suave y silenciosa."}
            </p>
            <Link className={styles.textLink} href="/escenico">
              <GlyphPair kind="up-right">
                {copy?.miradaCtaLabel ?? "Descubrir el universo escénico"}
              </GlyphPair>
            </Link>
            <div className={styles.tagline}>
              {copy?.miradaTagline ?? "CUERPO · NATURALEZA · IMAGINACIÓN"}
            </div>
          </ArteReveal>
        </div>
      </section>

      <section className={`${styles.contactSection} ${styles.anchor}`} id="contacto">
        <div className={`${styles.wrap} ${styles.contactTop}`}>
          <ArteReveal amount={0.3}>
            <span className={styles.eyebrow}>
              {copy?.contactEyebrow ?? "03 / Sigamos la conversación"}
            </span>
            <h2 className={styles.contactTitle}>
              {copy?.contactTitle ?? "¿Una obra te"}
              <br />
              hizo <em>{copy?.contactTitleEm ?? "sentir algo?"}</em>
            </h2>
            <p>
              {copy?.contactParagraph ??
                "Para consultar por una pieza, proponer una colaboración o conocer más del trabajo de Pájaro Maca."}
            </p>
          </ArteReveal>
          <ArteReveal className={styles.contactAction} delay={0.15} amount={0.3}>
            <a
              className={`${styles.pill} ${styles.contactPillAction}`}
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy?.contactCtaLabel ?? "Escríbeme en Instagram"}{" "}
              <Glyph kind="up-right" />
            </a>
          </ArteReveal>
        </div>
      </section>
    </>
  );
}
