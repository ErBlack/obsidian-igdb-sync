import { expect, test } from "vitest";
import { collectFields } from "./collect-fields.ts";

test("combines mapped and template fields without duplicates", () => {
  const mappings = [{ field: "name", property: "title" }];

  expect(collectFields(mappings, "{{name}} {{ summary }}")).toEqual(["name", "summary"]);
});

test.each(["genres.*", "toString"])("rejects unknown field %s", (field) => {
  expect(() => collectFields([], `{{${field}}}`)).toThrow(`Unknown IGDB field: ${field}`);
});
