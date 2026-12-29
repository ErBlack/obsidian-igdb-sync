import { expect, test } from "vitest";
import { getPropertyValue } from "./get-property-value.ts";

const game = {
  name: "Doom",
  first_release_date: 755222400,
  genres: [{ name: "Shooter" }, { name: "Shooter" }, { name: "Arcade" }],
  keywords: [],
  involved_companies: [{ company: { name: "id Software" } }],
  cover: { url: "//igdb.com/t_thumb/a.jpg" },
  screenshots: [{ url: "//igdb.com/t_thumb/b.jpg" }],
};

test.each([
  ["name", "Doom"],
  ["first_release_date", "1993-12-07"],
  ["genres.name", ["Shooter", "Arcade"]],
  ["involved_companies.company.name", ["id Software"]],
  ["cover.url", "https://igdb.com/t_cover_big_2x/a.jpg"],
  ["screenshots.url", ["https://igdb.com/t_1080p/b.jpg"]],
  ["keywords.name", undefined],
  ["themes.name", undefined],
] as const)("formats %s", (field, expected) => {
  expect(getPropertyValue(game, field, () => undefined)).toEqual(expected);
});

test("replaces only linkable names with links", () => {
  expect(getPropertyValue(game, "genres.name", () => "[[Link]]")).toEqual(["[[Link]]"]);
  expect(getPropertyValue(game, "name", () => "[[Link]]")).toBe("Doom");
});
