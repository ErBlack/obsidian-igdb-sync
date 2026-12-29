import type { GameFieldName } from "../api/game-fields.ts";
import { findPlaceholders } from "./template.ts";
import { validateFieldName } from "./validate-field-name.ts";

export function collectFields(mappings: { field: string }[], template: string): GameFieldName[] {
  return [
    ...new Set([
      ...mappings.map(({ field }) => validateFieldName(field)),
      ...findPlaceholders(template),
    ]),
  ];
}
