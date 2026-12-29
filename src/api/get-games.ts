import type { IgdbRequest } from "./create-request.ts";
import type { Game } from "./game.ts";
import type { GameFieldName } from "./game-fields.ts";

const PAGE_SIZE = 500;

export async function getGames(request: IgdbRequest, ids: number[], fields: GameFieldName[]) {
  const games: Game[] = [];

  for (let offset = 0; offset < ids.length; offset += PAGE_SIZE) {
    const page = ids.slice(offset, offset + PAGE_SIZE);

    games.push(
      ...(await request(
        `fields ${fields.join(",")}; where id = (${page.join(",")}); limit ${PAGE_SIZE};`,
      )),
    );
  }

  return games;
}
