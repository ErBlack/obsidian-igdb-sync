import { Notice } from "obsidian";
import { addNoteCommand } from "../api/add-note-command.ts";
import type { IgdbRequest } from "../api/create-request.ts";
import { writeGameId } from "../api/game-id.ts";
import { searchGames } from "../api/search-games.ts";
import type IgdbSyncPlugin from "../main.ts";
import { GameSearchModal } from "./game-search-modal.ts";

export function commandFindGame(plugin: IgdbSyncPlugin, request: IgdbRequest) {
  const { app } = plugin;

  addNoteCommand(plugin, {
    id: "find-game",
    name: "Find game for active note",
    run: (file) =>
      new GameSearchModal(app, {
        initialQuery: file.basename,
        search: (query) => searchGames(request, query),
        onChoose: async ({ id, name }) => {
          try {
            await writeGameId(app, file, id);
            new Notice(`Linked to ${name}`);
          } catch (error) {
            new Notice(String(error));
          }
        },
      }).open(),
  });
}
