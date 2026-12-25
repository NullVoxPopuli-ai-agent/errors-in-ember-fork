import { loadEntries } from "./load.ts";
import { fetchPullState, findStalePulls } from "./upstream.ts";

const stale = await findStalePulls(loadEntries("errors"), (url) =>
  fetchPullState(url, process.env["GITHUB_TOKEN"]),
);

if (stale.length > 0) {
  console.error(stale.join("\n"));
  console.error('\nSee "Awaiting" in CONTRIBUTING.md for what to do.');
  process.exitCode = 1;
} else {
  console.log("Every awaited pull request is still open");
}
