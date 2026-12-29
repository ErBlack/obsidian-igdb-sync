export const BLOCK_START = "%% igdb %%";
export const BLOCK_END = "%% /igdb %%";

const BLOCK_PATTERN = new RegExp(
  `^${BLOCK_START}$(?:(?!${BLOCK_START})[\\s\\S])*?^${BLOCK_END}$`,
  "m",
);

export function insertIgdbBlock(content: string, bodyStart: number, text: string): string {
  const frontmatter = content.slice(0, bodyStart);
  const body = content.slice(bodyStart);
  const block = `${BLOCK_START}\n${text}\n${BLOCK_END}`;

  const ownText = body.replace(BLOCK_PATTERN, "");

  if (ownText.includes(BLOCK_START) || ownText.includes(BLOCK_END)) {
    throw new Error("IGDB block markers are damaged");
  }

  if (ownText !== body) {
    return frontmatter + body.replace(BLOCK_PATTERN, () => block);
  }

  if (!text) return content;

  const separator = frontmatter && !frontmatter.endsWith("\n") ? "\n" : "";
  const rest = body.replace(/^\s*(\n|$)/, "");

  return `${frontmatter}${separator}${block}\n${rest && `\n${rest}`}`;
}
