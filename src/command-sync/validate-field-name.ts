import { GAME_FIELDS, type GameFieldName } from "../api/game-fields.ts";

export function validateFieldName(field: string): GameFieldName {
  if (!Object.hasOwn(GAME_FIELDS, field)) {
    throw new Error(`Unknown IGDB field: ${field}`);
  }

  return field as GameFieldName;
}
