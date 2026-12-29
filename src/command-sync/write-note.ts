import { type App, getFrontMatterInfo, type TFile } from "obsidian";
import { insertIgdbBlock } from "../igdb-block/insert-igdb-block.ts";
import type { NoteContent } from "./get-note-content.ts";

export async function writeNote(app: App, file: TFile, { properties, text }: NoteContent) {
  if (Object.keys(properties).length > 0) {
    await app.fileManager.processFrontMatter(file, (frontmatter: Record<string, unknown>) => {
      for (const [property, value] of Object.entries(properties)) {
        if (value === undefined) delete frontmatter[property];
        else frontmatter[property] = value;
      }
    });
  }

  await app.vault.process(file, (content) =>
    insertIgdbBlock(content, getFrontMatterInfo(content).contentStart, text),
  );
}
