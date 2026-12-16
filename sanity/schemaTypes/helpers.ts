import type { Rule } from "sanity";

export const required = (rule: Rule) => rule.required();

export const copyField = (
  name: string,
  title: string,
  type: "string" | "text" = "string",
  fieldset?: string,
) => ({
  name,
  title,
  type,
  ...(fieldset ? { fieldset } : {}),
});
