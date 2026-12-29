import { expect, test } from "vitest";
import { canSync } from "./can-sync.ts";

const settings = { clientId: "", mappings: [], template: "" };

test("needs a field with a property or a template with placeholders", () => {
  expect(canSync(settings)).toBe(false);
  expect(canSync({ ...settings, template: "plain text" })).toBe(false);
  expect(canSync({ ...settings, mappings: [{ field: "", property: "title" }] })).toBe(false);
  expect(canSync({ ...settings, mappings: [{ field: "name", property: "" }] })).toBe(false);
  expect(canSync({ ...settings, mappings: [{ field: "name", property: "title" }] })).toBe(true);
  expect(canSync({ ...settings, template: "{{name}}" })).toBe(true);
});
