import type { GameFieldName } from "../api/game-fields.ts";
import type { Game } from "../api/game.ts";
import { getPropertyValue } from "./get-property-value.ts";
import { renderTemplate } from "./template.ts";

export type NoteContent = ReturnType<typeof getNoteContent>;

export function getNoteContent(
  game: Game,
  mappings: { field: GameFieldName; property: string }[],
  template: string,
  findLink: (name: string) => string | undefined,
) {
  const properties: Record<string, ReturnType<typeof getPropertyValue>> = {};

  for (const { field, property } of mappings) {
    properties[property] = getPropertyValue(game, field, findLink) ?? properties[property];
  }

  return {
    properties,
    text: renderTemplate(template, game, findLink),
  };
}
