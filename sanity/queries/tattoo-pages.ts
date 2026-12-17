import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import { toggleName } from "@/app/_lib/content/copy-value";
import {
  TATTOO_COTIZAR_FIELDS,
  TATTOO_CUIDADOS_FIELDS,
  TATTOO_DESIGNS_FIELDS,
  TATTOO_LANDING_FIELDS,
  TATTOO_PORTFOLIO_FIELDS,
  TATTOO_SOBRE_MI_FIELDS,
  type TattooCotizarCopyDoc,
  type TattooCuidadosDoc,
  type TattooDesignsCopyDoc,
  type TattooLandingDoc,
  type TattooPortfolioCopyDoc,
  type TattooSobreMiDoc,
} from "@/app/_lib/tattoo/tattoo-copy";

const fields = (names: readonly string[]) => names.flatMap((name) => [name, toggleName(name)]).join(", ");
const options = (tag: string) => ({
  next: { revalidate: 300, tags: [tag] },
});

/** Landing page (/tatuajes): hero images, about image and every section copy. */
export const TATTOO_LANDING_QUERY = defineQuery(`*[_type == "tattooLanding" && isPublished == true][0]{
  ${fields(TATTOO_LANDING_FIELDS)},
  heroImages[]{ "src": asset->url, "alt": alt },
  "landingAboutImage": select(defined(landingAboutImage.asset) => { "src": landingAboutImage.asset->url, "alt": landingAboutImage.alt }),
  landingQuoteSteps[]{ title, text },
  landingCarePoints
}`);

export const TATTOO_PORTFOLIO_COPY_QUERY = defineQuery(`*[_type == "tattooPortfolioCopy" && isPublished == true][0]{
  ${fields(TATTOO_PORTFOLIO_FIELDS)}
}`);

export const TATTOO_DESIGNS_COPY_QUERY = defineQuery(`*[_type == "tattooDesignsCopy" && isPublished == true][0]{
  ${fields(TATTOO_DESIGNS_FIELDS)},
  designsProcessSteps[]{ title, text }
}`);

export const TATTOO_SOBRE_MI_QUERY = defineQuery(`*[_type == "tattooSobreMi" && isPublished == true][0]{
  ${fields(TATTOO_SOBRE_MI_FIELDS)},
  aboutStory, showAboutStory,
  "aboutImage": select(defined(aboutImage.asset) => { "src": aboutImage.asset->url, "alt": aboutImage.alt }),
  universeStyles
}`);

export const TATTOO_CUIDADOS_QUERY = defineQuery(`*[_type == "tattooCuidados" && isPublished == true][0]{
  ${fields(TATTOO_CUIDADOS_FIELDS)},
  careSignalsNormalItems
}`);

export const TATTOO_COTIZAR_QUERY = defineQuery(`*[_type == "tattooCotizar" && isPublished == true][0]{
  ${fields(TATTOO_COTIZAR_FIELDS)}
}`);

export const TATTOO_LANDING_TAG = "tattooLanding";
export const TATTOO_PORTFOLIO_TAG = "tattooPortfolioCopy";
export const TATTOO_DESIGNS_TAG = "tattooDesignsCopy";
export const TATTOO_SOBRE_MI_TAG = "tattooSobreMi";
export const TATTOO_CUIDADOS_TAG = "tattooCuidados";
export const TATTOO_COTIZAR_TAG = "tattooCotizar";

export async function fetchTattooLandingDoc(): Promise<TattooLandingDoc | null> {
  return client.fetch<TattooLandingDoc | null>(TATTOO_LANDING_QUERY, {}, options(TATTOO_LANDING_TAG));
}

export async function fetchTattooPortfolioCopyDoc(): Promise<TattooPortfolioCopyDoc | null> {
  return client.fetch<TattooPortfolioCopyDoc | null>(TATTOO_PORTFOLIO_COPY_QUERY, {}, options(TATTOO_PORTFOLIO_TAG));
}

export async function fetchTattooDesignsCopyDoc(): Promise<TattooDesignsCopyDoc | null> {
  return client.fetch<TattooDesignsCopyDoc | null>(TATTOO_DESIGNS_COPY_QUERY, {}, options(TATTOO_DESIGNS_TAG));
}

export async function fetchTattooSobreMiDoc(): Promise<TattooSobreMiDoc | null> {
  return client.fetch<TattooSobreMiDoc | null>(TATTOO_SOBRE_MI_QUERY, {}, options(TATTOO_SOBRE_MI_TAG));
}

export async function fetchTattooCuidadosDoc(): Promise<TattooCuidadosDoc | null> {
  return client.fetch<TattooCuidadosDoc | null>(TATTOO_CUIDADOS_QUERY, {}, options(TATTOO_CUIDADOS_TAG));
}

export async function fetchTattooCotizarDoc(): Promise<TattooCotizarCopyDoc | null> {
  return client.fetch<TattooCotizarCopyDoc | null>(TATTOO_COTIZAR_QUERY, {}, options(TATTOO_COTIZAR_TAG));
}
