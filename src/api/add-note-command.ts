import type { Plugin, TFile } from "obsidian";

export function addNoteCommand(
  plugin: Plugin,
  {
    id,
    name,
    isAvailable = () => true,
    run,
  }: {
    id: string;
    name: string;
    isAvailable?: (file: TFile) => boolean;
    run: (file: TFile) => void;
  },
) {
  plugin.addCommand({
    id,
    name,
    checkCallback: (checking) => {
      const file = plugin.app.workspace.getActiveFile();

      if (file?.extension !== "md" || !isAvailable(file)) return false;
      if (!checking) run(file);

      return true;
    },
  });
}
