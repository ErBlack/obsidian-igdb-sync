import { type App, PluginSettingTab, type Setting, type SettingDefinitionItem } from "obsidian";
import { GAME_FIELD_GROUPS, type GameField } from "../api/game-fields.ts";
import type IgdbSyncPlugin from "../main.ts";
import { CLIENT_SECRET_ID, type FieldMapping } from "./settings.ts";

export class IgdbSyncSettingTab extends PluginSettingTab {
  #plugin: IgdbSyncPlugin;

  constructor(app: App, plugin: IgdbSyncPlugin) {
    super(app, plugin);
    this.#plugin = plugin;
  }

  getSettingDefinitions(): SettingDefinitionItem[] {
    const { mappings } = this.#plugin.settings;

    return [
      {
        name: "Client ID",
        desc: "From your application in the Twitch developer console.",
        control: { type: "text", key: "clientId" },
      },
      {
        name: "Client secret",
        desc: "Kept in the secret storage, not in the plugin settings.",
        render: (setting: Setting) => this.#renderClientSecret(setting),
      },
      {
        type: "list",
        heading: "Fields",
        emptyState: "Add a field to sync it into a note property.",
        addItem: {
          name: "Add field",
          action: () => {
            mappings.push({ field: "", property: "" });
            void this.#plugin.saveSettings();
            this.update();
          },
        },
        onDelete: (index) => {
          mappings.splice(index, 1);
          void this.#plugin.saveSettings();
          this.update();
        },
        items: mappings.map((mapping, index) => ({
          id: String(index),
          name: "",
          searchable: false,
          render: (setting: Setting) => this.#renderMapping(setting, mapping),
        })),
      },
      {
        name: "Note template",
        desc: "Text for the note body. Placeholders use the same field names, e.g. {{cover.url}}.",
        control: {
          type: "textarea",
          key: "template",
          placeholder: "![]({{cover.url}})",
          rows: 6,
        },
      },
    ];
  }

  #renderClientSecret(setting: Setting) {
    const { secretStorage } = this.app;

    setting.addText((text) => {
      text.inputEl.type = "password";
      text.setValue(secretStorage.getSecret(CLIENT_SECRET_ID) ?? "").onChange((value) => {
        secretStorage.setSecret(CLIENT_SECRET_ID, value);
      });
    });
  }

  #renderMapping(setting: Setting, mapping: FieldMapping) {
    setting
      .addDropdown((dropdown) => {
        dropdown.addOption("", "Choose a field");

        for (const [label, fields] of Object.entries(GAME_FIELD_GROUPS)) {
          const group = dropdown.selectEl.createEl("optgroup", { attr: { label } });

          for (const [field, { description }] of Object.entries<GameField>(fields)) {
            group.createEl("option", {
              value: field,
              text: description ? `${field} (${description})` : field,
            });
          }
        }

        dropdown.setValue(mapping.field).onChange((value) => {
          mapping.field = value as FieldMapping["field"];
          void this.#plugin.saveSettings();
        });
      })
      .addText((text) =>
        text
          .setPlaceholder("Note property, e.g. genres")
          .setValue(mapping.property)
          .onChange((value) => {
            mapping.property = value.trim();
            void this.#plugin.saveSettings();
          }),
      );
  }
}
