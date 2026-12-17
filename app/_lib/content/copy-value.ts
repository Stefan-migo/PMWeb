/**
 * Copy fields stored in Sanity can carry a boolean `show<Field>` toggle
 * (initialValue true). When the toggle is off the page receives an empty
 * string so the text disappears; when the field is absent or blank the page
 * falls back to the approved static copy.
 */
export const toggleName = (field: string): string =>
  `show${field.charAt(0).toUpperCase()}${field.slice(1)}`;

export type CopyText = string | undefined;

export function readCopyText(doc: Record<string, unknown> | null | undefined, field: string): CopyText {
  if (!doc) return undefined;
  if (doc[toggleName(field)] === false) return "";
  const raw = doc[field];
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}
