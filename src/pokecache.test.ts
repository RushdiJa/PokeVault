import { expect, test } from "vitest";
import { Cache } from "./pokecache.js";

test.concurrent.each([
  {
    key: "https://example.com",
    val: "testdata",
    interval: 50,
  },
  {
    key: "https://example.com/path",
    val: "moretestdata",
    interval: 75,
  },
])("caches and reaps entries after $interval ms", async ({ key, val, interval }) => {
  const cache = new Cache(interval);

  try {
    cache.add(key, val);
    const cached = cache.get<string>(key);
    expect(cached).toBe(val);

    await new Promise((resolve) => setTimeout(resolve, interval * 2));
    const reaped = cache.get<string>(key);
    expect(reaped).toBe(undefined);
  } finally {
    cache.stopReapLoop();
  }
});
