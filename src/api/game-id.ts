import type { App, TFile } from "obsidian";

const ID_PROPERTY = "igdb_id";

export function readGameId(app: App, file: TFile): number | undefined {
  const id = Number(app.metadataCache.getFileCache(file)?.frontmatter?.[ID_PROPERTY]);

  return Number.isInteger(id) && id > 0 ? id : undefined;
}

export function writeGameId(app: App, file: TFile, id: number): Promise<void> {
  return app.fileManager.processFrontMatter(file, (frontmatter: Record<string, unknown>) => {
    frontmatter[ID_PROPERTY] = id;
  });
}
