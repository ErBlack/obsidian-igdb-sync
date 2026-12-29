import { expect, test } from "vitest";
import { createLinkFinder } from "./create-link-finder.ts";

const find = createLinkFinder([
  { file: "SNES.md", name: "SNES", aliases: ["Super Nintendo", "PC"] },
  { file: "PC.md", name: "PC", aliases: [] },
]);

test("finds notes by name and alias ignoring case", () => {
  expect(find("snes", "a.md")).toBe("SNES.md");
  expect(find("super nintendo", "a.md")).toBe("SNES.md");
  expect(find("NES", "a.md")).toBeUndefined();
});

test("prefers names over aliases", () => {
  expect(find("PC", "a.md")).toBe("PC.md");
});

test("does not link a note to itself", () => {
  expect(find("PC", "PC.md")).toBeUndefined();
});
