import { beforeEach, expect, test, vi } from "vitest";
import { createRequest } from "./create-request.ts";

const requestUrl = vi.hoisted(() => vi.fn());

vi.mock("obsidian", () => ({ requestUrl }));
vi.stubGlobal(
  "sleep",
  vi.fn(() => new Promise((resolve) => setTimeout(resolve))),
);

const credentials = { clientId: "id", clientSecret: "secret" };

beforeEach(() => {
  requestUrl.mockReset();
  requestUrl.mockResolvedValueOnce({ json: { access_token: "t1" } });
});

test("reuses the token and pauses between requests", async () => {
  requestUrl.mockResolvedValue({ json: [1] });

  const request = createRequest(() => credentials);

  expect(await request("a")).toEqual([1]);
  await request("b");

  expect(requestUrl).toHaveBeenCalledTimes(3);
  expect(requestUrl).toHaveBeenLastCalledWith({
    url: "https://api.igdb.com/v4/games",
    method: "POST",
    headers: { "Client-ID": "id", Authorization: "Bearer t1" },
    body: "b",
  });
  expect(sleep).toHaveBeenCalledWith(260);
});

test("requests a new token when the credentials change", async () => {
  requestUrl.mockResolvedValue({ json: [] });

  const getCredentials = vi.fn().mockReturnValue(credentials);
  const request = createRequest(getCredentials);

  await request("a");
  getCredentials.mockReturnValue({ clientId: "id", clientSecret: "new" });
  await request("a");

  expect(requestUrl).toHaveBeenCalledTimes(4);
});

test("refreshes an expired token", async () => {
  requestUrl.mockRejectedValueOnce({ status: 401 });
  requestUrl.mockResolvedValueOnce({ json: { access_token: "t2" } });
  requestUrl.mockResolvedValueOnce({ json: [1] });

  expect(await createRequest(() => credentials)("a")).toEqual([1]);
});

test("gives up on a stalled request and keeps working", async () => {
  requestUrl.mockReturnValueOnce(new Promise(() => undefined));
  requestUrl.mockResolvedValueOnce({ json: [1] });

  const request = createRequest(() => credentials);

  await expect(request("a")).rejects.toThrow("timed out");
  expect(await request("b")).toEqual([1]);
});

test("keeps working after an API error", async () => {
  requestUrl.mockRejectedValueOnce({ status: 400 });
  requestUrl.mockResolvedValueOnce({ json: [1] });

  const request = createRequest(() => credentials);

  await expect(request("a")).rejects.toEqual({ status: 400 });
  expect(await request("b")).toEqual([1]);
});
