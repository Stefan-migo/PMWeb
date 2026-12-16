/**
 * Editable copy and images of the Escénico landing (/escenico).
 *
 * Lives in one Sanity document (`scenicLanding`). When it is missing,
 * unpublished or Sanity fails, the page keeps its approved static copy and
 * photos from `portfolio.ts`. Empty fields also fall back to the static copy.
 */

import { toPlainParagraphs } from "@/app/_lib/pages/page-content";

export interface ScenicLandingImage {
  src: string;
  alt: string;
}

export interface ScenicHeroImage extends ScenicLandingImage {
  title: string;
}

export interface ScenicStageCopy {
  name: string;
  detail: string;
  place: string;
  role: string;
  photo: ScenicLandingImage | null;
}

export interface ScenicTimelineCopy {
  period: string;
  title: string;
  detail: string;
}

export interface ScenicLandingCopy {
  hero: {
    images: ScenicHeroImage[];
    author: string;
    discipline: string;
    explore: string;
  };
  works: { eyebrow: string; note: string; heading: string; intro: string; otherLabel: string; exploreLabel: string };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    paragraphs: string[];
    quote: string;
    linkLabel: string;
    image: ScenicLandingImage | null;
    imageCaption: string;
  };
  international: {
    eyebrow: string;
    noteBefore: string;
    noteAfter: string;
    heading: string;
    intro: string;
    stages: ScenicStageCopy[];
  };
  gallery: { heading: string; intro: string; hint: string; counterLabel: string; images: ScenicLandingImage[] };
  trajectory: {
    eyebrow: string;
    heading: string;
    intro: string;
    expandLabel: string;
    downloadLabel: string;
    main: ScenicTimelineCopy[];
    full: ScenicTimelineCopy[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    email: string;
    city: string;
    instagram: { label: string; detail: string; href: string };
    phone: { label: string; detail: string; href: string };
    portfolio: { label: string; detail: string };
  };
}

type ScalarDoc = Record<string, unknown>;

export interface ScenicLandingDoc {
  heroImages?: Array<{ src?: string | null; alt?: string | null; title?: string | null } | null> | null;
  aboutBody?: unknown;
  aboutImage?: { src?: string | null; alt?: string | null } | null;
  internationalStages?: Array<{
    name?: string | null;
    detail?: string | null;
    place?: string | null;
    role?: string | null;
    image?: { src?: string | null; alt?: string | null } | null;
  } | null> | null;
  galleryImages?: Array<{ src?: string | null; alt?: string | null } | null> | null;
  mainTimeline?: Array<{ period?: string | null; title?: string | null; detail?: string | null } | null> | null;
  fullTimeline?: Array<{ period?: string | null; title?: string | null; detail?: string | null } | null> | null;
  [field: string]: unknown;
}

export type ScenicLandingLoader = () => Promise<ScenicLandingDoc | null>;

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

const image = (value: unknown): ScenicLandingImage | null => {
  const candidate = value as { src?: unknown; alt?: unknown } | null | undefined;
  const src = text(candidate?.src);
  if (!src) return null;
  return { src, alt: text(candidate?.alt) };
};

const timeline = (value: unknown): ScenicTimelineCopy[] =>
  (Array.isArray(value) ? value : [])
    .map((item) => ({
      period: text((item as ScalarDoc)?.period),
      title: text((item as ScalarDoc)?.title),
      detail: text((item as ScalarDoc)?.detail),
    }))
    .filter((item) => item.period.length > 0 && item.title.length > 0);

export function toScenicLanding(doc: ScenicLandingDoc | null | undefined): ScenicLandingCopy | null {
  if (!doc) return null;
  const t = (field: string) => text(doc[field]);
  const body = toPlainParagraphs(doc.aboutBody);

  const heroImages = (Array.isArray(doc.heroImages) ? doc.heroImages : [])
    .map((item) => {
      const mapped = image(item);
      if (!mapped) return null;
      return { ...mapped, title: text((item as ScalarDoc)?.title) || "Archivo escénico" };
    })
    .filter((item): item is ScenicHeroImage => item !== null);

  const stages = (Array.isArray(doc.internationalStages) ? doc.internationalStages : [])
    .map((stage) => {
      const name = text(stage?.name);
      if (!name) return null;
      return {
        name,
        detail: text(stage?.detail),
        place: text(stage?.place),
        role: text(stage?.role),
        photo: image(stage?.image),
      };
    })
    .filter((stage): stage is ScenicStageCopy => stage !== null);

  const galleryImages = (Array.isArray(doc.galleryImages) ? doc.galleryImages : [])
    .map((item) => image(item))
    .filter((item): item is ScenicLandingImage => item !== null);

  return {
    hero: {
      images: heroImages,
      author: t("heroAuthor"),
      discipline: t("heroDiscipline"),
      explore: t("heroExploreLabel"),
    },
    works: {
      eyebrow: t("worksEyebrow"),
      note: t("worksNote"),
      heading: t("worksHeading"),
      intro: t("worksIntro"),
      otherLabel: t("worksOtherLabel"),
      exploreLabel: t("worksExploreLabel"),
    },
    about: {
      eyebrow: t("aboutEyebrow"),
      heading: t("aboutHeading"),
      lead: body[0] ?? "",
      paragraphs: body.slice(1),
      quote: t("aboutQuote"),
      linkLabel: t("aboutLinkLabel"),
      image: image(doc.aboutImage),
      imageCaption: t("aboutImageCaption"),
    },
    international: {
      eyebrow: t("internationalEyebrow"),
      noteBefore: t("internationalNoteBefore"),
      noteAfter: t("internationalNoteAfter"),
      heading: t("internationalHeading"),
      intro: t("internationalIntro"),
      stages,
    },
    gallery: {
      heading: t("galleryHeading"),
      intro: t("galleryIntro"),
      hint: t("galleryHint"),
      counterLabel: t("galleryCounterLabel"),
      images: galleryImages,
    },
    trajectory: {
      eyebrow: t("trajectoryEyebrow"),
      heading: t("trajectoryHeading"),
      intro: t("trajectoryIntro"),
      expandLabel: t("trajectoryExpandLabel"),
      downloadLabel: t("trajectoryDownloadLabel"),
      main: timeline(doc.mainTimeline),
      full: timeline(doc.fullTimeline),
    },
    contact: {
      eyebrow: t("contactEyebrow"),
      heading: t("contactHeading"),
      intro: t("contactIntro"),
      email: t("contactEmail"),
      city: t("contactCity"),
      instagram: {
        label: t("contactInstagramLabel"),
        detail: t("contactInstagramDetail"),
        href: t("contactInstagramUrl"),
      },
      phone: {
        label: t("contactPhoneLabel"),
        detail: t("contactPhoneDetail"),
        href: t("contactPhoneUrl"),
      },
      portfolio: {
        label: t("contactPortfolioLabel"),
        detail: t("contactPortfolioDetail"),
      },
    },
  };
}

async function loadFromSanity(): Promise<ScenicLandingDoc | null> {
  const { fetchScenicLandingDoc } = await import("@/sanity/queries/scenic-pages");
  return fetchScenicLandingDoc();
}

export async function getScenicLanding(
  load: ScenicLandingLoader = loadFromSanity,
): Promise<ScenicLandingCopy | null> {
  try {
    return toScenicLanding(await load());
  } catch {
    return null;
  }
}
