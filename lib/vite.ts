import { copyFileSync, existsSync, readFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";

import { parseEntry } from "./format.ts";
import { loadEntries } from "./load.ts";

import type { Blueprints, ErrorSummary } from "../app/types.ts";
import type { Plugin } from "vite";

const id = "virtual:errors";

/**
 * - `import errors from "virtual:errors"` gives the summaries that search needs, for every entry.
 * - `import entry from "./errors/<slug>.md"` gives one whole entry.
 */
export function errorEntries(folder: string): Plugin {
  const root = resolve(folder);

  return {
    name: "error-entries",
    resolveId(source) {
      if (source === id) return `\0${id}`;
    },
    load(source) {
      if (source !== `\0${id}`) return;

      this.addWatchFile(root);

      const summaries = loadEntries(root).map((entry): ErrorSummary => {
        this.addWatchFile(join(root, `${entry.slug}.md`));

        return {
          slug: entry.slug,
          title: entry.title,
          stage: entry.stage,
          messages: entry.messages.map(({ text, package: name, versions }) => ({
            text,
            package: name,
            versions,
          })),
          fixes: [...new Set(entry.fixes.map((fix) => fix.kind))],
          affects: entry.affects,
          conflicts: entry.conflicts,
        };
      });

      return `export default ${JSON.stringify(summaries)};`;
    },
    transform(code, file) {
      if (dirname(file) !== root || !file.endsWith(".md")) return;

      return {
        code: `export default ${JSON.stringify(parseEntry(basename(file, ".md"), code))};`,
        map: null,
      };
    },
  };
}

const blueprintsId = "virtual:blueprints";

/** `import blueprints from "virtual:blueprints"` gives the dependencies that errors mention, of each blueprint. */
export function blueprintVersions(file: string, folder: string): Plugin {
  return {
    name: "blueprint-versions",
    resolveId(source) {
      if (source === blueprintsId) return `\0${blueprintsId}`;
    },
    load(source) {
      if (source !== `\0${blueprintsId}`) return;

      this.addWatchFile(resolve(file));
      this.addWatchFile(resolve(folder));

      const { lookedUp, blueprints } = JSON.parse(readFileSync(file, "utf8")) as Blueprints;
      const used = new Set(
        loadEntries(folder).flatMap((entry) => entry.messages.map((message) => message.package)),
      );

      function pick<Value>(packages: Record<string, Value>) {
        return Object.fromEntries(Object.entries(packages).filter(([name]) => used.has(name)));
      }

      const data: Blueprints = {
        lookedUp: lookedUp.filter((name) => used.has(name)),
        blueprints: blueprints.map((blueprint) => ({
          ...blueprint,
          direct: pick(blueprint.direct),
          indirect: pick(blueprint.indirect),
        })),
      };

      return `export default ${JSON.stringify(data)};`;
    },
  };
}

/** Static hosts serve `404.html` for a URL that has no page. */
export function notFoundPage(outDir = "dist"): Plugin {
  return {
    name: "not-found-page",
    apply: "build",
    enforce: "post",
    closeBundle: {
      order: "post",
      sequential: true,
      handler() {
        const page = join(outDir, "404/index.html");

        if (existsSync(page)) copyFileSync(page, join(outDir, "404.html"));
      },
    },
  };
}
