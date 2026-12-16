import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, readToken } from "./env";

/**
 * Read client for public pages. It reads published documents from the Sanity
 * CDN; server components pass Next cache options per query.
 */
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
  stega: false,
  token: readToken,
});
