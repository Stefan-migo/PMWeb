/**
 * Sanity connection settings.
 *
 * The public triple (projectId, dataset, apiVersion) is safe in the browser:
 * the dataset is public read through the Sanity CDN. Tokens and the webhook
 * secret are server-only and never get the NEXT_PUBLIC_ prefix.
 */
const DEFAULT_API_VERSION = "2025-02-19";

function assertValue(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || DEFAULT_API_VERSION;

export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  "NEXT_PUBLIC_SANITY_PROJECT_ID",
);

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  "NEXT_PUBLIC_SANITY_DATASET",
);

/** Server-only. Only needed for private datasets or draft preview. */
export const readToken = process.env.SANITY_API_READ_TOKEN;

/** Server-only. Shared secret of the revalidation webhook. */
export const revalidateSecret = process.env.SANITY_REVALIDATE_SECRET;
