import { pullPattern } from "./format.ts";

import type { ErrorEntry } from "../app/types.ts";

export type PullState = "open" | "closed" | "merged";

/** Asks GitHub for the state of a pull request. A token is optional, and raises the rate limit. */
export async function fetchPullState(url: string, token?: string): Promise<PullState> {
  const [, owner, repo, number] = pullPattern.exec(url) ?? [];
  const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/pulls/${number}`, {
    headers: {
      accept: "application/vnd.github+json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  });

  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);

  const pull = (await response.json()) as { state: "open" | "closed"; merged_at: string | null };

  return pull.merged_at ? "merged" : pull.state;
}

/** Lists each awaited pull request that is not open any more, or that could not be looked up. */
export async function findStalePulls(
  entries: Pick<ErrorEntry, "slug" | "awaiting">[],
  stateOf: (url: string) => Promise<PullState>,
): Promise<string[]> {
  const slugs = new Map<string, Set<string>>();

  for (const { slug, awaiting } of entries) {
    for (const { url } of awaiting.flatMap((item) => item.pulls)) {
      slugs.set(url, (slugs.get(url) ?? new Set()).add(slug));
    }
  }

  const stale: string[] = [];

  for (const [url, users] of slugs) {
    let state: string;

    try {
      state = await stateOf(url);
    } catch (error) {
      state = `not checked (${(error as Error).message})`;
    }

    if (state !== "open") {
      stale.push(`${url} is ${state}: ${[...users].map((slug) => `errors/${slug}.md`).join(", ")}`);
    }
  }

  return stale;
}
