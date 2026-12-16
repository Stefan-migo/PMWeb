import Image from "next/image";
import type { PageSection } from "@/app/_lib/pages/page-content";
import styles from "./PageSections.module.css";

/**
 * Renders the editable copy of a pageContent document: heading, paragraphs and
 * an optional image per section. Pages fall back to their static copy when the
 * document is missing.
 */
export function PageSections({ sections }: { sections: PageSection[] }) {
  if (sections.length === 0) return null;

  return (
    <div className={styles.sections}>
      {sections.map((section, index) => (
        <section key={`${section.heading || "seccion"}-${index}`} className={styles.section}>
          {section.heading && <h2 className={styles.heading}>{section.heading}</h2>}
          {section.paragraphs.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
          {section.image && (
            <Image
              className={styles.image}
              src={section.image.src}
              alt={section.image.alt}
              width={1600}
              height={1200}
              sizes="(max-width: 760px) 100vw, 45vw"
            />
          )}
        </section>
      ))}
    </div>
  );
}
