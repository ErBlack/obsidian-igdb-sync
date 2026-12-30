import { EXTERNAL_SOURCES } from "./external-sources.ts";
import type { Game } from "./game.ts";

type Item<T> = NonNullable<T> extends (infer Element)[] ? Element : NonNullable<T>;

type FieldAt<T, Path> = Path extends keyof T
  ? GameField
  : Path extends `${infer Key extends keyof T & string}.${infer Rest}`
    ? FieldAt<Item<T[Key]>, Rest>
    : never;

export interface GameField {
  format: "text" | "link" | "number" | "date" | "cover" | "image";
  description?: string;
}

export const GAME_FIELD_GROUPS = {
  General: {
    name: { format: "text" },
    summary: { format: "text" },
    storyline: { format: "text" },
    first_release_date: { format: "date" },
    "game_type.type": { format: "text", description: "main game, DLC, remake, etc." },
    "game_status.status": { format: "text", description: "release status" },
    version_title: { format: "text", description: "e.g. Gold edition" },
    "alternative_names.name": { format: "text" },
    url: { format: "text", description: "IGDB page" },
    "websites.url": { format: "text" },
  },
  Ratings: {
    rating: { format: "number", description: "IGDB users" },
    rating_count: { format: "number", description: "IGDB users" },
    aggregated_rating: { format: "number", description: "critics" },
    aggregated_rating_count: { format: "number", description: "critics" },
    total_rating: { format: "number", description: "users and critics" },
    total_rating_count: { format: "number", description: "users and critics" },
    hypes: { format: "number", description: "follows before release" },
  },
  Gameplay: {
    "genres.name": { format: "link" },
    "themes.name": { format: "link" },
    "keywords.name": { format: "link" },
    "game_modes.name": { format: "link", description: "single player, multiplayer, etc." },
    "player_perspectives.name": { format: "link", description: "first person, third person, etc." },
  },
  "Platforms and companies": {
    "platforms.name": { format: "link" },
    "platforms.abbreviation": { format: "link", description: "e.g. PS5" },
    "language_supports.language.name": { format: "link" },
    "involved_companies.company.name": {
      format: "link",
      description: "developers, publishers, etc.",
    },
    "game_engines.name": { format: "link" },
  },
  "Related games": {
    "franchises.name": { format: "link" },
    "collections.name": { format: "link", description: "game series" },
    "parent_game.name": { format: "link", description: "main game of a DLC or expansion" },
    "version_parent.name": { format: "link", description: "main game of a version" },
    "bundles.name": { format: "link", description: "bundles with this game" },
    "dlcs.name": { format: "link" },
    "expansions.name": { format: "link" },
    "standalone_expansions.name": { format: "link" },
    "expanded_games.name": { format: "link" },
    "remakes.name": { format: "link" },
    "remasters.name": { format: "link" },
    "ports.name": { format: "link" },
    "forks.name": { format: "link" },
    "similar_games.name": { format: "link" },
  },
  Images: {
    "cover.url": { format: "cover" },
    "screenshots.url": { format: "image" },
    "artworks.url": { format: "image" },
  },
  "External IDs": EXTERNAL_SOURCES,
} as const satisfies Record<string, Record<string, GameField>>;

type FieldNames<Group> = Group extends unknown ? keyof Group : never;

export type GameFieldName = FieldNames<(typeof GAME_FIELD_GROUPS)[keyof typeof GAME_FIELD_GROUPS]>;

export const GAME_FIELDS: {
  [Path in GameFieldName]: FieldAt<Game & typeof EXTERNAL_SOURCES, Path>;
} = Object.fromEntries(
  Object.values(GAME_FIELD_GROUPS).flatMap((fields) => Object.entries<GameField>(fields)),
) as Record<GameFieldName, GameField>;
