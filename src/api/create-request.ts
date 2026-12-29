import { requestUrl } from "obsidian";
import type { Game } from "./game.ts";

const REQUEST_INTERVAL = 260;
const REQUEST_TIMEOUT = 30_000;

export interface IgdbCredentials {
  clientId: string;
  clientSecret: string;
}

export type IgdbRequest = ReturnType<typeof createRequest>;

export function createRequest(getCredentials: () => IgdbCredentials) {
  let token: (IgdbCredentials & { value: string }) | undefined;
  let queue: Promise<unknown> = Promise.resolve();

  async function requestGames(body: string): Promise<Game[]> {
    const credentials = getCredentials();
    const { clientId, clientSecret } = credentials;

    if (token?.clientId !== clientId || token.clientSecret !== clientSecret) {
      token = { ...credentials, value: await requestToken(credentials) };
    }

    const response = await requestUrl({
      url: "https://api.igdb.com/v4/games",
      method: "POST",
      headers: { "Client-ID": clientId, Authorization: `Bearer ${token.value}` },
      body,
    });

    return response.json as Game[];
  }

  async function send(body: string): Promise<Game[]> {
    try {
      return await requestGames(body);
    } catch (error) {
      if ((error as { status?: number }).status !== 401) throw error;

      token = undefined;

      return requestGames(body);
    }
  }

  return function request(body: string): Promise<Game[]> {
    const result = queue.then(() =>
      Promise.race([
        send(body),
        sleep(REQUEST_TIMEOUT).then(() => {
          throw new Error("IGDB request timed out");
        }),
      ]),
    );

    queue = result.catch(() => undefined).then(() => sleep(REQUEST_INTERVAL));

    return result;
  };
}

async function requestToken({ clientId, clientSecret }: IgdbCredentials): Promise<string> {
  const response = await requestUrl({
    url: "https://id.twitch.tv/oauth2/token",
    method: "POST",
    contentType: "application/x-www-form-urlencoded",
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: "client_credentials",
    }).toString(),
  });

  return (response.json as { access_token: string }).access_token;
}
