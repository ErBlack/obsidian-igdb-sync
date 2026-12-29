import { expect, test } from "vitest";
import { renderTemplate } from "./template.ts";

const game = { summary: "Costs $&", genres: [{ name: "Shooter" }, { name: "Arcade" }] };

test("fills placeholders", () => {
  expect(renderTemplate("{{ genres.name }}\n\n{{summary}}", game, () => undefined)).toBe(
    "Shooter, Arcade\n\nCosts $&",
  );
});

test("drops lines whose placeholders are all empty", () => {
  expect(
    renderTemplate("About\nStory: {{storyline}}\n{{storyline}}{{summary}}", game, () => undefined),
  ).toBe("About\nCosts $&");
});

test("keeps multiline text inside a quote", () => {
  expect(renderTemplate("> {{summary}}", { summary: "a\n\nb" }, () => undefined)).toBe(
    "> a\n> \n> b",
  );
});

test("repeats a line for every image", () => {
  const screenshots = [{ url: "//igdb.com/t_thumb/a.jpg" }, { url: "//igdb.com/t_thumb/b.jpg" }];

  expect(
    renderTemplate(
      "![{{name}}]({{screenshots.url}})",
      { name: "Doom", screenshots },
      () => undefined,
    ),
  ).toBe("![Doom](https://igdb.com/t_1080p/a.jpg)\n![Doom](https://igdb.com/t_1080p/b.jpg)");
});
