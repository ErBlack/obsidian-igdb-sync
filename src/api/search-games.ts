import type { IgdbRequest } from "./create-request.ts";

export function searchGames(request: IgdbRequest, name: string) {
  return request(
    `search ${JSON.stringify(name)}; fields name,first_release_date,platforms.name,cover.url; limit 20;`,
  );
}
