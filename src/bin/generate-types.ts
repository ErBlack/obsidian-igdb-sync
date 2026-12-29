#!/usr/bin/env node
const schema = (await process.stdin.setEncoding("utf8").toArray()).join("");
const messages = new Map(
  Array.from(schema.matchAll(/^message (\w+) \{(.*?)^\}/gms), ([, name, body]) => [name, body]),
);
const scalars: Record<string, string> = { string: "string", bool: "boolean" };
const names = new Set(["Game"]);
const interfaces: string[] = [];

for (const name of names) {
  const fields: string[] = [];
  const body = messages.get(name) ?? "";

  for (const [, repeated, type, field, options] of body.matchAll(
    /^\s*(repeated )?([\w.]+) (\w+) = \d+(.*);/gm,
  )) {
    if (options.includes("deprecated")) continue;
    if (messages.has(type)) names.add(type);

    const fieldType = messages.has(type) ? type : (scalars[type] ?? "number");

    fields.push(`${field}${field === "id" ? "" : "?"}: ${fieldType}${repeated ? "[]" : ""};`);
  }

  interfaces.push(`interface ${name} {\n${fields.join("\n")}\n}`);
}

process.stdout.write(`export ${interfaces.join("\n\n")}`);
