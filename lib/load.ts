import { readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";

import { EntryError, parseEntry } from "./format.ts";

import type { ErrorEntry } from "../app/types.ts";

/** Reads every entry of a folder, sorted by file name. Throws one error that lists all problems. */
export function loadEntries(folder: string): ErrorEntry[] {
  const entries: ErrorEntry[] = [];
  const failures: string[] = [];

  for (const file of readdirSync(folder).sort()) {
    if (!file.endsWith(".md")) continue;

    try {
      entries.push(parseEntry(basename(file, ".md"), readFileSync(join(folder, file), "utf8")));
    } catch (error) {
      if (!(error instanceof EntryError)) throw error;
      failures.push(error.message);
    }
  }

  const slugs = new Set(entries.map((entry) => entry.slug));

  for (const entry of entries) {
    for (const slug of entry.related) {
      // An entry that failed to parse is already reported.
      if (slugs.has(slug) || failures.some((text) => text.startsWith(`errors/${slug}.md:`)))
        continue;
      failures.push(`errors/${entry.slug}.md: related entry "${slug}" does not exist`);
    }
  }

  if (failures.length > 0) throw new Error(failures.join("\n"));

  return entries;
}
