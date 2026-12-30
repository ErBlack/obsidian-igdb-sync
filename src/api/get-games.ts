import type { IgdbRequest } from "./create-request.ts";
import { getExternalIds, getRequestFields } from "./external-ids.ts";
import type { Game } from "./game.ts";
import type { GameFieldName } from "./game-fields.ts";

const PAGE_SIZE = 500;

export async function getGames(request: IgdbRequest, ids: number[], fields: GameFieldName[]) {
  const games: (Game & { nintendo?: string | string[] })[] = [];

  for (let offset = 0; offset < ids.length; offset += PAGE_SIZE) {
    const page = ids.slice(offset, offset + PAGE_SIZE);

    const found = await request(
      `fields ${getRequestFields(fields).join(",")}; where id = (${page.join(",")}); limit ${PAGE_SIZE};`,
    );

    games.push(...found.map((game) => ({ ...game, ...getExternalIds(game) })));
  }

  return games;
}
