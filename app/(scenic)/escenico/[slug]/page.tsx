import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getScenicSheetBySlug, getScenicSheets } from "@/app/_lib/scenic/scenic-sheets";
import { featuredWorks, workSheetCredits } from "@/app/_lib/scenic/portfolio";
import { getScenicSheetCopy } from "@/app/_lib/scenic/scenic-sheet-copy";
import { Glyph } from "@/app/_components/shared/Glyph";
import styles from "../escenico.module.css";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const sheets = await getScenicSheets();
  return sheets.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = await getScenicSheetBySlug(slug);

  if (!work) {
    return { title: "Obra no encontrada — Escénico" };
  }

  const description =
    work.summary?.split("\n\n")[0] ??
    `${work.title}: ${work.macarenaRoles.join(", ")}. ${work.yearLabel}.`;

  return {
    title: `${work.title} — Escénico`,
    description,
    openGraph: {
      title: `${work.title} | PajaroMaca`,
      description,
    },
  };
}

export default async function ScenicWorkPage({ params }: PageProps) {
  const { slug } = await params;
  const work = await getScenicSheetBySlug(slug);

  if (!work) {
    notFound();
  }

  const [presentation, copy] = await Promise.all([
    Promise.resolve(featuredWorks.find((item) => item.work.slug === work.slug)),
    getScenicSheetCopy().catch(() => null),
  ]);
  const kindLabel: Record<string, string> = {
    obra: copy?.kindObra || "Obra",
    videoclip: copy?.kindVideoclip || "Videoclip",
    espacio: copy?.kindEspacio || "Espacio",
  };
  const summaryParagraphs = work.summary?.split("\n\n") ?? [];
  const credits = workSheetCredits(work);
  const sanityCover = work.media?.image?.src ? work.media.image : work.media?.poster?.src ? work.media.poster : null;
  const cover = sanityCover ?? presentation?.cover ?? null;
  const hasSanityMedia = Boolean(work.media?.image?.src || work.media?.poster?.src || work.media?.videoUrl);

  return (
    <main>
      <article className={styles.workSheet}>
        <div className={styles.workSheetTop}>
          <Link href="/escenico#obras" className={styles.textLink}>
            <Glyph kind="left" /> {copy?.backLabel || "Volver a Escénico"}
          </Link>
          <p className={styles.eyebrow}>
            {kindLabel[work.kind]} · {work.yearLabel}
            {work.status === "premiered" && (
              <span className={styles.workSheetTag}>{copy?.premieredLabel || "Estrenada"}</span>
            )}
          </p>
          <h1 className={styles.workSheetTitle}>{work.title}</h1>
          {work.entity && <p className={styles.dialogSubtitle}>{work.entity}</p>}
          {work.place && <p className={styles.dialogSubtitle}>{work.place}</p>}
        </div>

        {work.media?.videoUrl ? (
          <div className={styles.workSheetCover}>
            <video
              controls
              playsInline
              poster={work.media.poster?.src}
              src={work.media.videoUrl}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        ) : cover ? (
          <div className={styles.workSheetCover}>
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 1200px"
            />
          </div>
        ) : null}

        <div className={styles.workSheetColumns}>
          <div>
            <h2>{copy?.aboutHeading || "SOBRE LA OBRA"}</h2>
            {summaryParagraphs.length > 0 ? (
              summaryParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))
            ) : (
              <p>{work.artDirectionNote}</p>
            )}

            {summaryParagraphs.length > 0 && work.artDirectionNote && (
              <>
                <h2>{copy?.artDirectionHeading || "RESEÑA DE DIRECCIÓN DE ARTE"}</h2>
                <p>{work.artDirectionNote}</p>
              </>
            )}

            {work.cast.length > 0 && (
              <>
                <h2>{copy?.castHeading || "CREADORES INTÉRPRETES"}</h2>
                <p>{work.cast.join(", ")}.</p>
              </>
            )}
          </div>

          <section aria-labelledby="ficha-heading">
            <h2 id="ficha-heading">{copy?.techHeading || "Ficha técnica"}</h2>
            <dl className={styles.credits}>
              {credits.map((credit) => (
                <div key={`${credit.role}-${credit.person}`}>
                  <dt>{credit.role}</dt>
                  <dd>{credit.person}</dd>
                </div>
              ))}
              {presentation?.extraCredit && (
                <div>
                  <dt>{presentation.extraCredit.role}</dt>
                  <dd>{presentation.extraCredit.person}</dd>
                </div>
              )}
            </dl>
          </section>
        </div>

        {!hasSanityMedia && presentation && presentation.photos.length > 0 && (
          <div className={styles.workSheetPhotos}>
            {presentation.photos.map((photo) => (
              <div key={photo.src} className={styles.workSheetPhoto}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 600px"
                />
              </div>
            ))}
          </div>
        )}
      </article>
    </main>
  );
}
