import { defineConfig } from "eslint/config";
import obsidianmd from "eslint-plugin-obsidianmd";

export default defineConfig(
  {
    ignores: ["main.js"],
  },
  {
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: ["manifest.json", "eslint.config.mjs"],
        },
        tsconfigRootDir: import.meta.dirname,
        extraFileExtensions: [".json"],
      },
    },
  },
  ...obsidianmd.configs.recommended,
  {
    rules: {
      "obsidianmd/ui/sentence-case": [
        "error",
        { enforceCamelCaseLower: true, brands: ["IGDB", "Twitch"] },
      ],
    },
  },
  {
    files: ["package.json"],
    rules: {
      "depend/ban-dependencies": ["error", { allowed: ["lint-staged"] }],
    },
  },
);
