import { GAME_FIELDS, type GameFieldName } from "../api/game-fields.ts";
import { getPropertyValue } from "./get-property-value.ts";
import { validateFieldName } from "./validate-field-name.ts";

const PLACEHOLDER_PATTERN = /\{\{\s*([^{}]*?)\s*\}\}/g;

export function hasPlaceholders(template: string): boolean {
  return template.search(PLACEHOLDER_PATTERN) !== -1;
}

export function findPlaceholders(template: string): GameFieldName[] {
  return Array.from(template.matchAll(PLACEHOLDER_PATTERN), ([, field]) =>
    validateFieldName(field),
  );
}

export function renderTemplate(
  template: string,
  game: object,
  findLink: (name: string) => string | undefined,
): string {
  return template
    .split("\n")
    .flatMap((line) => {
      const placeholders = findPlaceholders(line);
      const values = new Map(
        placeholders.map((field) => [
          field,
          [getPropertyValue(game, field, findLink) ?? []].flat(),
        ]),
      );

      if (placeholders.length > 0 && ![...values.values()].flat().some(String)) {
        return [];
      }

      const imageCounts = placeholders
        .filter((field) => GAME_FIELDS[field].format === "image")
        .map((field) => values.get(field)?.length ?? 0);

      const [prefix] = /^[\s>]*/.exec(line) ?? [""];

      return Array.from({ length: Math.max(1, ...imageCounts) }, (_, index) =>
        line.replace(PLACEHOLDER_PATTERN, (_, field: GameFieldName) => {
          const found = values.get(field) ?? [];

          return GAME_FIELDS[field].format === "image"
            ? String(found[index] ?? "")
            : found.join(", ").replaceAll("\n", `\n${prefix}`);
        }),
      );
    })
    .join("\n")
    .trim();
}
