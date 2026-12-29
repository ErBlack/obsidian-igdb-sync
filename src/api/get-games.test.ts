import { expect, test, vi } from "vitest";
import { getGames } from "./get-games.ts";

test("splits games into pages of 500", async () => {
  const request = vi.fn().mockResolvedValue([{ id: 1 }]);
  const ids = Array.from({ length: 501 }, (_, index) => index);

  expect(await getGames(request, ids, ["name"])).toHaveLength(2);
  expect(request).toHaveBeenLastCalledWith("fields name; where id = (500); limit 500;");
});
