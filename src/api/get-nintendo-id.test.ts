import { expect, test, vi } from "vitest";
import { getNintendoId } from "./get-nintendo-id.ts";

const requestUrl = vi.hoisted(() => vi.fn());

vi.mock("obsidian", () => ({ requestUrl }));
vi.stubGlobal("sleep", () => new Promise((resolve) => setTimeout(resolve)));

const game = {
  id: 1,
  websites: [{ id: 1, url: "https://www.nintendo.com/x/", type: { id: 24, type: "Nintendo" } }],
};

test("reads the ID of the page product", async () => {
  const data = {
    props: {
      pageProps: {
        initialApolloState: { other: { nsuid: "2" } },
        analytics: { product: { nsuid: "3" } },
      },
    },
  };

  requestUrl.mockResolvedValue({
    text: `<script id="__NEXT_DATA__" type="application/json">${JSON.stringify(data)}</script>`,
  });

  expect(await getNintendoId(game)).toBe("3");
});

test("rejects an unknown page", async () => {
  requestUrl.mockResolvedValue({ text: "" });

  await expect(getNintendoId(game)).rejects.toThrow("No product data");
});

test("gives up on a stalled page", async () => {
  requestUrl.mockReturnValue(new Promise(() => undefined));

  await expect(getNintendoId(game)).rejects.toThrow("timed out");
});
