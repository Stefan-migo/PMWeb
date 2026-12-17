import type { FieldDefinition, Rule } from "sanity";
import { toggleName } from "@/app/_lib/content/copy-value";

export const required = (rule: Rule) => rule.required();
export { toggleName };

type CopyField = FieldDefinition & {
  options?: { copyField?: boolean; copyTitle?: string; [key: string]: unknown };
};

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
  options: { copyField: true, copyTitle: title },
});

/** Adds a boolean «Mostrar · …» toggle after every copy field in the list. */
export const withCopyToggles = (fields: CopyField[]): CopyField[] =>
  fields.flatMap((field) => {
    if (!field.options?.copyField) return [field];
    const title = field.options.copyTitle ?? field.title ?? field.name;
    return [
      field,
      {
        name: toggleName(field.name),
        title: `Mostrar · ${title}`,
        type: "boolean",
        initialValue: true,
        description: "Si está desactivado, este texto no se muestra en la página.",
        ...(field.fieldset ? { fieldset: field.fieldset } : {}),
      } as CopyField,
    ];
  });
