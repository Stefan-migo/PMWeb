import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import { toggleName } from "@/app/_lib/content/copy-value";
import {
  ARTE_GALLERY_FIELDS,
  ARTE_LANDING_FIELDS,
  ARTE_SOBRE_MI_FIELDS,
  ARTE_TIENDA_FIELDS,
  ARTE_WORK_DETAIL_FIELDS,
  type ArteGalleryCopyDoc,
  type ArteLandingDoc,
  type ArteSobreMiDoc,
  type ArteTiendaDoc,
  type ArteWorkDetailCopyDoc,
} from "@/app/_lib/arte/arte-pages";

const fields = (names: readonly string[]) => names.flatMap((name) => [name, toggleName(name)]).join(", ");
const options = (tag: string) => ({ next: { revalidate: 300, tags: [tag] } });

export const ARTE_LANDING_QUERY = defineQuery(`*[_type == "arteLanding" && isPublished == true][0]{
  ${fields(ARTE_LANDING_FIELDS)},
  heroImages[]{ "src": asset->url, "alt": alt, bg, ink },
  "miradaImage": select(defined(miradaImage.asset) => { "src": miradaImage.asset->url, "alt": miradaImage.alt })
}`);

export const ARTE_GALLERY_COPY_QUERY = defineQuery(`*[_type == "arteGalleryCopy" && isPublished == true][0]{
  ${fields(ARTE_GALLERY_FIELDS)}
}`);

export const ARTE_WORK_DETAIL_COPY_QUERY = defineQuery(`*[_type == "arteWorkDetailCopy" && isPublished == true][0]{
  ${fields(ARTE_WORK_DETAIL_FIELDS)}
}`);

export const ARTE_SOBRE_MI_QUERY = defineQuery(`*[_type == "arteSobreMi" && isPublished == true][0]{
  ${fields(ARTE_SOBRE_MI_FIELDS)},
  statementBody, showStatementBody,
  "image": select(defined(image.asset) => { "src": image.asset->url, "alt": image.alt })
}`);

export const ARTE_TIENDA_QUERY = defineQuery(`*[_type == "arteTienda" && isPublished == true][0]{
  ${fields(ARTE_TIENDA_FIELDS)},
  shippingParagraphs,
  products[]{ label, name, detail, price, "image": select(defined(image.asset) => { "src": image.asset->url, "alt": image.alt }) }
}`);

export async function fetchArteLandingDoc(): Promise<ArteLandingDoc | null> {
  return client.fetch<ArteLandingDoc | null>(ARTE_LANDING_QUERY, {}, options("arteLanding"));
}

export async function fetchArteGalleryCopyDoc(): Promise<ArteGalleryCopyDoc | null> {
  return client.fetch<ArteGalleryCopyDoc | null>(ARTE_GALLERY_COPY_QUERY, {}, options("arteGalleryCopy"));
}

export async function fetchArteWorkDetailCopyDoc(): Promise<ArteWorkDetailCopyDoc | null> {
  return client.fetch<ArteWorkDetailCopyDoc | null>(ARTE_WORK_DETAIL_COPY_QUERY, {}, options("arteWorkDetailCopy"));
}

export async function fetchArteSobreMiDoc(): Promise<ArteSobreMiDoc | null> {
  return client.fetch<ArteSobreMiDoc | null>(ARTE_SOBRE_MI_QUERY, {}, options("arteSobreMi"));
}

export async function fetchArteTiendaDoc(): Promise<ArteTiendaDoc | null> {
  return client.fetch<ArteTiendaDoc | null>(ARTE_TIENDA_QUERY, {}, options("arteTienda"));
}
