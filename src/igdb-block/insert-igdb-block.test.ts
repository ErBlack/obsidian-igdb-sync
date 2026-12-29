import { expect, test } from "vitest";
import { insertIgdbBlock } from "./insert-igdb-block.ts";

const block = "%% igdb %%\nnew\n%% /igdb %%";

test.each([
  ["creates a block in an empty note", "", `${block}\n`],
  ["keeps existing text below the block", "Text\n", `${block}\n\nText\n`],
  ["drops leading blank lines but keeps indentation", "\n \n    code\n", `${block}\n\n    code\n`],
  ["ignores a blank body", " \n ", `${block}\n`],
  ["replaces only its own block", "A\n%% igdb %%\nold\n%% /igdb %%\nB\n", `A\n${block}\nB\n`],
])("%s", (_, body, expected) => {
  expect(insertIgdbBlock(body, 0, "new")).toBe(expected);
});

test("inserts the block after frontmatter", () => {
  expect(insertIgdbBlock("---\na: 1\n---\nText", 13, "new")).toBe(
    `---\na: 1\n---\n${block}\n\nText`,
  );
  expect(insertIgdbBlock("---\na: 1\n---", 12, "new")).toBe(`---\na: 1\n---\n${block}\n`);
});

test("clears its block but does not create an empty one", () => {
  expect(insertIgdbBlock(`${block}\nText`, 0, "")).toBe("%% igdb %%\n\n%% /igdb %%\nText");
  expect(insertIgdbBlock("Text", 0, "")).toBe("Text");
});

test("inserts special replacement patterns as is", () => {
  expect(insertIgdbBlock(block, 0, "$&")).toBe("%% igdb %%\n$&\n%% /igdb %%");
});

test.each([
  "%% igdb %%\nText",
  "Text\n%% /igdb %%",
  `%% igdb %%\nText\n${block}`,
  `${block}\nText\n%% /igdb %%`,
  `${block}\nText\n${block}`,
])("refuses to touch damaged markers in %j", (body) => {
  expect(() => insertIgdbBlock(body, 0, "new")).toThrow("damaged");
});
