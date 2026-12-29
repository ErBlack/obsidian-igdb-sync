import { addNoteCommand } from "../api/add-note-command.ts";
import { readGameId } from "../api/game-id.ts";
import type { IgdbRequest } from "../api/create-request.ts";
import type IgdbSyncPlugin from "../main.ts";
import { canSync } from "./can-sync.ts";
import { syncNotes } from "./sync-notes.ts";

export function commandSyncCurrent(plugin: IgdbSyncPlugin, request: IgdbRequest) {
  addNoteCommand(plugin, {
    id: "sync-current",
    name: "Sync active note",
    isAvailable: (file) => canSync(plugin.settings) && readGameId(plugin.app, file) !== undefined,
    run: (file) => void syncNotes(plugin.app, request, plugin.settings, [file]),
  });
}
