import type { IgdbSyncSettings } from "../settings/settings.ts";
import { hasPlaceholders } from "./template.ts";

export function canSync({ mappings, template }: IgdbSyncSettings): boolean {
  return mappings.some(({ field, property }) => field && property) || hasPlaceholders(template);
}
