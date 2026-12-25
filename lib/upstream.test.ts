import assert from "node:assert/strict";
import { test } from "node:test";

import { findStalePulls } from "./upstream.ts";

import type { PullState } from "./upstream.ts";

function entry(slug: string, ...urls: string[]) {
  const pulls = urls.map((url) => ({ title: "A change", url }));

  return { slug, awaiting: [{ release: "dep 2", checked: "2026-12-25", pulls }] };
}

void test("lists the pull requests that are not open, once each", async () => {
  const states: Record<string, PullState> = { a: "open", b: "merged", c: "closed" };
  const asked: string[] = [];
  const stale = await findStalePulls(
    [entry("one", "a", "b"), entry("two", "b", "c", "d")],
    (url) => {
      asked.push(url);

      const state = states[url];

      return state ? Promise.resolve(state) : Promise.reject(new Error("GitHub answered 404"));
    },
  );

  assert.deepEqual(asked, ["a", "b", "c", "d"]);
  assert.deepEqual(stale, [
    "b is merged: errors/one.md, errors/two.md",
    "c is closed: errors/two.md",
    "d is not checked (GitHub answered 404): errors/two.md",
  ]);
});
