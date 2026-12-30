import { EXTERNAL_SOURCES } from "./external-sources.ts";
import type { GameFieldName } from "./game-fields.ts";
import type { Game } from "./game.ts";

const EXTERNAL_ID_FIELDS = [
  "external_games.uid",
  "external_games.external_game_source.name",
  "websites.url",
  "websites.type.type",
];

export function getRequestFields(fields: GameFieldName[]) {
  const paths = fields.flatMap((field) => (field in EXTERNAL_SOURCES ? EXTERNAL_ID_FIELDS : field));

  return [...new Set(paths)];
}

export function getExternalIds({
  external_games = [],
}: Game): Record<string, string | string[] | undefined> {
  return Object.fromEntries(
    Object.keys(EXTERNAL_SOURCES).map((source) => {
      const uids = external_games
        .filter((game) => game.external_game_source?.name?.toLowerCase() === source)
        .flatMap(({ uid = [] }) => uid);

      return [source, uids.length > 1 ? uids : uids[0]];
    }),
  );
}
