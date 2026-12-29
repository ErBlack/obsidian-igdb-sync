import type { IgdbRequest } from "../api/create-request.ts";
import type IgdbSyncPlugin from "../main.ts";
import { canSync } from "./can-sync.ts";
import { syncNotes } from "./sync-notes.ts";

export function commandSyncAll(plugin: IgdbSyncPlugin, request: IgdbRequest) {
  const { app } = plugin;

  plugin.addCommand({
    id: "sync-all",
    name: "Sync all notes",
    checkCallback: (checking) => {
      if (!canSync(plugin.settings)) return false;
      if (!checking) void syncNotes(app, request, plugin.settings, app.vault.getMarkdownFiles());

      return true;
    },
  });
}
