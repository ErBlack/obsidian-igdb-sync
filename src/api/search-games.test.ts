import { expect, test, vi } from "vitest";
import { searchGames } from "./search-games.ts";

test("escapes the search query", async () => {
  const request = vi.fn().mockResolvedValue([]);

  await searchGames(request, 'A "B" \\');

  expect(request).toHaveBeenCalledWith(expect.stringContaining('search "A \\"B\\" \\\\";'));
});
