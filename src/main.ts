import { Plugin } from "obsidian";
import { createRequest } from "./api/create-request.ts";
import { commandFindGame } from "./command-find-game/command-find-game.ts";
import { blockMarkersPlugin } from "./igdb-block/block-markers-plugin.ts";
import { IgdbSyncSettingTab } from "./settings/igdb-sync-setting-tab.ts";
import { type IgdbSyncSettings, readCredentials } from "./settings/settings.ts";
import { commandSyncAll } from "./command-sync/command-sync-all.ts";
import { commandSyncCurrent } from "./command-sync/command-sync-current.ts";

export default class IgdbSyncPlugin extends Plugin {
  declare settings: IgdbSyncSettings;
  #settingTab = new IgdbSyncSettingTab(this.app, this);

  async onload() {
    await this.loadSettings();

    this.addSettingTab(this.#settingTab);
    this.registerEditorExtension(blockMarkersPlugin);

    const request = createRequest(() => readCredentials(this.app, this.settings));

    commandFindGame(this, request);
    commandSyncCurrent(this, request);
    commandSyncAll(this, request);
  }

  async onExternalSettingsChange() {
    await this.loadSettings();
    this.#settingTab.update();
  }

  async loadSettings() {
    this.settings = {
      clientId: "",
      mappings: [],
      template: "",
      ...((await this.loadData()) as Partial<IgdbSyncSettings> | null),
    };
  }

  saveSettings() {
    return this.saveData(this.settings);
  }
}
