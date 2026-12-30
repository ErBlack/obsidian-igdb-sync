import type { App, TFile } from "obsidian";
import { expect, test, vi } from "vitest";
import { syncNotes } from "./sync-notes.ts";

const { Notice, requestUrl } = vi.hoisted(() => ({ Notice: vi.fn(), requestUrl: vi.fn() }));

vi.mock("obsidian", () => ({
  Notice,
  requestUrl,
  getFrontMatterInfo: () => ({ contentStart: 0 }),
  parseFrontMatterAliases: () => null,
}));
vi.stubGlobal("sleep", () => new Promise(() => undefined));

test("updates the rest of the note when the Nintendo page fails", async () => {
  const file = { basename: "Hades" } as TFile;
  const frontmatter: Record<string, unknown> = { igdb_id: 1, nintendo: "old" };
  let body = "";
  const app = {
    metadataCache: { getFileCache: () => ({ frontmatter }) },
    vault: {
      getMarkdownFiles: () => [file],
      process: async (_: TFile, change: (content: string) => string) => {
        body = change(body);
      },
    },
    fileManager: {
      processFrontMatter: async (_: TFile, change: (data: typeof frontmatter) => void) =>
        change(frontmatter),
    },
  } as unknown as App;
  const game = {
    id: 1,
    name: "Hades",
    external_games: [{ id: 1, uid: "1145360", external_game_source: { id: 1, name: "Steam" } }],
    websites: [{ id: 1, url: "https://www.nintendo.com/x/", type: { id: 24, type: "Nintendo" } }],
  };

  requestUrl.mockRejectedValue(new Error("status 404"));

  await syncNotes(
    app,
    async () => [game],
    {
      clientId: "",
      mappings: [
        { field: "name", property: "title" },
        { field: "nintendo", property: "nintendo" },
        { field: "steam", property: "steam" },
      ],
      template: "{{name}} {{steam}}\n{{nintendo}}",
    },
    [file],
  );

  expect(frontmatter).toEqual({ igdb_id: 1, nintendo: "old", title: "Hades", steam: "1145360" });
  expect(body).toContain("Hades 1145360\nold");
  expect(Notice).toHaveBeenCalledExactlyOnceWith("Hades: nintendo: Error: status 404");
});
