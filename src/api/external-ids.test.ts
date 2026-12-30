import { expect, test } from "vitest";
import { getExternalIds, getRequestFields } from "./external-ids.ts";

test("replaces external IDs with IGDB fields", () => {
  expect(getRequestFields(["name", "websites.url", "steam", "gog"])).toEqual([
    "name",
    "websites.url",
    "external_games.uid",
    "external_games.external_game_source.name",
    "websites.type.type",
  ]);
});

test("returns IDs by source", () => {
  const external_games = [
    ["Steam", "220"],
    ["Amazon", "a"],
    ["Amazon", "b"],
  ].map(([name, uid], id) => ({ id, uid, external_game_source: { id, name } }));

  expect(getExternalIds({ id: 1, external_games })).toEqual({ steam: "220", amazon: ["a", "b"] });
});
