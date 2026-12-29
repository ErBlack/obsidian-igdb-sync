import { type App, Notice, SuggestModal } from "obsidian";
import { getImageUrl } from "../api/get-image-url.ts";
import type { Game } from "../api/game.ts";

const SEARCH_DELAY = 300;

interface GameSearchModalOptions {
  initialQuery: string;
  search: (query: string) => Promise<Game[]>;
  onChoose: (game: Game) => Promise<void>;
}

export class GameSearchModal extends SuggestModal<Game> {
  #options: GameSearchModalOptions;

  constructor(app: App, options: GameSearchModalOptions) {
    super(app);
    this.#options = options;
    this.emptyStateText = "No games found";
    this.setPlaceholder("Search IGDB");
  }

  onOpen() {
    void super.onOpen();
    this.inputEl.value = this.#options.initialQuery;
    this.inputEl.dispatchEvent(new Event("input"));
  }

  async getSuggestions(input: string): Promise<Game[]> {
    const query = input.trim();

    if (!query) return [];

    await sleep(SEARCH_DELAY);

    if (this.inputEl.value !== input) return [];

    try {
      const games = await this.#options.search(query);

      return this.inputEl.value === input ? games : [];
    } catch (error) {
      new Notice(String(error));

      return [];
    }
  }

  renderSuggestion(
    { name, first_release_date, platforms = [], cover }: Game,
    element: HTMLElement,
  ) {
    element.addClass("igdb-sync-game");

    element.createEl(cover?.url ? "img" : "div", {
      cls: "igdb-sync-game-cover",
      attr: cover?.url ? { src: getImageUrl(cover.url, "cover_small"), alt: "" } : {},
    });

    const info = element.createDiv();

    info.createDiv({ text: name });
    info.createEl("small", {
      text: [
        first_release_date && new Date(first_release_date * 1000).getUTCFullYear(),
        platforms.map((platform) => platform.name).join(", "),
      ]
        .filter(Boolean)
        .join(" · "),
    });
  }

  onChooseSuggestion(game: Game) {
    void this.#options.onChoose(game);
  }
}
