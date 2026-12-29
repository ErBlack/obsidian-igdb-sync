import { expect, test } from "vitest";
import { getNoteContent } from "./get-note-content.ts";

const game = { id: 1, name: "Doom" };

test("returns properties, including empty ones, and the rendered template", () => {
  const content = getNoteContent(
    game,
    [
      { field: "name", property: "title" },
      { field: "themes.name", property: "themes" },
    ],
    "{{name}}",
    () => undefined,
  );

  expect(content).toStrictEqual({ properties: { title: "Doom", themes: undefined }, text: "Doom" });
});

test("keeps the found value when two fields share a property", () => {
  const content = getNoteContent(
    game,
    [
      { field: "name", property: "title" },
      { field: "version_title", property: "title" },
    ],
    "",
    () => undefined,
  );

  expect(content).toStrictEqual({ properties: { title: "Doom" }, text: "" });
});
