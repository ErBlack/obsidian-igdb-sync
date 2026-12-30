import { requestUrl } from "obsidian";
import type { Game } from "./game.ts";

const REQUEST_TIMEOUT = 30_000;
const PAGE_DATA_PATTERN = /<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s;

interface PageData {
  props: { pageProps: { analytics: { product: { nsuid?: string } } } };
}

export async function getNintendoId({ websites }: Game) {
  const url = websites?.find(({ type }) => type?.type === "Nintendo")?.url;

  if (!url) return undefined;

  const { text } = await Promise.race([
    requestUrl(url),
    sleep(REQUEST_TIMEOUT).then(() => {
      throw new Error("Nintendo request timed out");
    }),
  ]);
  const [, data] = PAGE_DATA_PATTERN.exec(text) ?? [];

  if (!data) throw new Error("No product data on the Nintendo page");

  const { props } = JSON.parse(data) as PageData;

  return props.pageProps.analytics.product.nsuid;
}
