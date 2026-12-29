import { GAME_FIELDS, type GameFieldName } from "../api/game-fields.ts";
import { getImageUrl } from "../api/get-image-url.ts";

export type PropertyValue = string | number;

function readPath(value: unknown, path: string[]): unknown {
  if (Array.isArray(value)) {
    return value.flatMap((item) => readPath(item, path));
  }

  if (path.length === 0) return value;
  if (typeof value !== "object" || value === null) return undefined;

  const [key, ...rest] = path;

  return readPath((value as Record<string, unknown>)[key], rest);
}

function formatValue(
  value: PropertyValue,
  field: GameFieldName,
  findLink: (name: string) => string | undefined,
): PropertyValue {
  switch (GAME_FIELDS[field].format) {
    case "link":
      return findLink(String(value)) ?? value;
    case "date":
      return new Date(Number(value) * 1000).toISOString().slice(0, 10);
    case "cover":
      return getImageUrl(String(value), "cover_big_2x");
    case "image":
      return getImageUrl(String(value), "1080p");
    case "text":
    case "number":
      return value;
  }
}

export function getPropertyValue(
  game: object,
  field: GameFieldName,
  findLink: (name: string) => string | undefined,
): PropertyValue | PropertyValue[] | undefined {
  const found = readPath(game, field.split("."));
  const values = [found]
    .flat()
    .filter((value) => value !== undefined && value !== null)
    .map((value) => formatValue(value as PropertyValue, field, findLink));

  if (values.length === 0) return undefined;

  return Array.isArray(found) ? [...new Set(values)] : values[0];
}
