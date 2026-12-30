import { type App, Notice, parseFrontMatterAliases, type TFile } from "obsidian";
import type { IgdbRequest } from "../api/create-request.ts";
import { readGameId } from "../api/game-id.ts";
import { getGames } from "../api/get-games.ts";
import { getNintendoId } from "../api/get-nintendo-id.ts";
import type { FieldMapping, IgdbSyncSettings } from "../settings/settings.ts";
import { collectFields } from "./collect-fields.ts";
import { createLinkFinder } from "./create-link-finder.ts";
import { getNoteContent } from "./get-note-content.ts";
import { writeNote } from "./write-note.ts";

export async function syncNotes(
  app: App,
  request: IgdbRequest,
  { mappings: savedMappings, template }: IgdbSyncSettings,
  files: TFile[],
) {
  try {
    const mappings = savedMappings.flatMap(({ field, property }) =>
      field && property ? [{ field, property }] : [],
    );
    const fields = collectFields(mappings, template);
    const notes = selectLinkedNotes(app, files);
    const games = await getGames(request, [...new Set(notes.map(({ gameId }) => gameId))], fields);
    const gamesById = new Map(games.map((game) => [game.id, game]));
    const findLink = createVaultLinkFinder(app);
    const failures: string[] = [];

    for (const { file, gameId } of notes) {
      const game = gamesById.get(gameId);

      if (!game) {
        failures.push(`${file.basename}: IGDB ID ${gameId} not found`);
        continue;
      }

      try {
        if (fields.includes("nintendo")) {
          try {
            game.nintendo = await getNintendoId(game);
          } catch (error) {
            failures.push(`${file.basename}: nintendo: ${String(error)}`);
            game.nintendo = readSavedNintendoId(app, file, mappings);
          }
        }

        const content = getNoteContent(game, mappings, template, (name) => findLink(name, file));

        await writeNote(app, file, content);
      } catch (error) {
        failures.push(`${file.basename}: ${String(error)}`);
      }
    }

    if (failures.length > 0) new Notice(failures.join("\n"));
  } catch (error) {
    new Notice(String(error));
  }
}

function readSavedNintendoId(app: App, file: TFile, mappings: FieldMapping[]) {
  const property = mappings.find(({ field }) => field === "nintendo")?.property;

  return property
    ? (app.metadataCache.getFileCache(file)?.frontmatter?.[property] as string | undefined)
    : undefined;
}

function selectLinkedNotes(app: App, files: TFile[]) {
  return files.flatMap((file) => {
    const gameId = readGameId(app, file);

    return gameId === undefined ? [] : [{ file, gameId }];
  });
}

function createVaultLinkFinder(app: App) {
  const findNote = createLinkFinder(
    app.vault.getMarkdownFiles().map((file) => ({
      file,
      name: file.basename,
      aliases:
        parseFrontMatterAliases(app.metadataCache.getFileCache(file)?.frontmatter ?? null) ?? [],
    })),
  );

  return (name: string, source: TFile) => {
    const target = findNote(name, source);

    return target && `[[${app.metadataCache.fileToLinktext(target, source.path)}]]`;
  };
}
