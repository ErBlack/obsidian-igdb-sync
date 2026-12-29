import type { App } from "obsidian";
import type { IgdbCredentials } from "../api/create-request.ts";
import type { GameFieldName } from "../api/game-fields.ts";

export const CLIENT_SECRET_ID = "igdb-sync-client-secret";

export interface FieldMapping {
  field: GameFieldName | "";
  property: string;
}

export interface IgdbSyncSettings {
  clientId: string;
  mappings: FieldMapping[];
  template: string;
}

export function readCredentials(app: App, settings: IgdbSyncSettings): IgdbCredentials {
  const clientId = settings.clientId.trim();
  const clientSecret = app.secretStorage.getSecret(CLIENT_SECRET_ID)?.trim();

  if (!clientId || !clientSecret) {
    throw new Error("Set the client ID and client secret in settings");
  }

  return { clientId, clientSecret };
}
