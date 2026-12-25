/**
 * The format of an error entry: `errors/<slug>.md`, YAML front matter and a Markdown body.
 * CONTRIBUTING.md describes it for the people who write entries.
 */
import { Marked } from "marked";
import semver from "semver";
import { parse } from "yaml";

import type {
  Affected,
  Awaited,
  Conflict,
  ErrorEntry,
  Fix,
  FixKind,
  Link,
  Message,
  Reproduction,
  Stage,
} from "../app/types.ts";

function escapeHtml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

/** Marks the added and removed lines of a ```diff block. */
const marked = new Marked({
  renderer: {
    code({ text, lang }) {
      if (lang !== "diff") return false;

      const lines = text.split("\n").map((line) => {
        const name = line.startsWith("+") ? "added" : line.startsWith("-") ? "removed" : undefined;

        return name ? `<span class="${name}">${escapeHtml(line)}</span>` : escapeHtml(line);
      });

      return `<pre><code>${lines.join("\n")}</code></pre>\n`;
    },
  },
});

const stages = ["install", "build", "types", "lint", "boot", "runtime", "test"] satisfies Stage[];

/** The fields that each kind of fix needs, besides `kind`. */
const required: Record<FixKind, (keyof Fix)[]> = {
  "migrate-off-addon": ["package", "steps"],
  "upgrade-addon": ["package", "version"],
  "pin-dependency": ["package", "version"],
  "install-polyfill": ["package", "url", "steps"],
  "realign-dependencies": ["packages"],
  "change-config": ["steps"],
  "change-code": ["steps"],
};

const entryKeys = [
  "title",
  "stage",
  "messages",
  "fixes",
  "affects",
  "conflicts",
  "awaiting",
  "reproductions",
  "related",
  "links",
];
const messageKeys = ["text", "package", "versions", "source", "note"];
const fixKeys = [
  "kind",
  "when",
  "package",
  "version",
  "packages",
  "parent",
  "replacement",
  "url",
  "steps",
];

type Fields = Record<string, unknown>;

export class EntryError extends Error {
  problems: string[];

  constructor(file: string, problems: string[]) {
    super(problems.map((problem) => `${file}: ${problem}`).join("\n"));
    this.problems = problems;
  }
}

function isFields(value: unknown): value is Fields {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isText(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function isUrl(value: unknown): value is string {
  return isText(value) && /^https?:\/\//.test(value) && URL.canParse(value);
}

/** The URL of a pull request: its owner, repository and number. */
export const pullPattern = /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/pull\/(\d+)$/;

function isDay(value: string): boolean {
  const date = new Date(`${value}T00:00:00Z`);

  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(`${value}T`);
}

function markdown(text: string): string {
  return marked.parse(text, { async: false });
}

/** Reads one entry. Throws an `EntryError` that lists every problem in the file. */
export function parseEntry(slug: string, source: string): ErrorEntry {
  const file = `errors/${slug}.md`;
  const problems: string[] = [];
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n([\s\S]*))?$/.exec(source);

  if (!match)
    throw new EntryError(file, ["does not start with YAML front matter between --- lines"]);

  let data: unknown;

  try {
    data = parse(match[1] ?? "");
  } catch (error) {
    throw new EntryError(file, [`front matter is not valid YAML: ${(error as Error).message}`]);
  }

  if (!isFields(data)) throw new EntryError(file, ["front matter has no fields"]);

  const body = (match[2] ?? "").trim();

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) problems.push("file name is not kebab-case");
  if (!body) problems.push("has no body: say why the error happens");

  function unknownKeys(fields: Fields, known: string[], where: string) {
    for (const key of Object.keys(fields)) {
      if (!known.includes(key)) problems.push(`${where}unknown field "${key}"`);
    }
  }

  function list(fields: Fields, key: string, where = ""): unknown[] {
    const value = fields[key];

    if (value === undefined) return [];
    if (Array.isArray(value)) return value;
    problems.push(`${where}${key} is not a list`);

    return [];
  }

  function text(fields: Fields, key: string, where = ""): string | undefined {
    const value = fields[key];

    if (value === undefined) return;
    if (isText(value)) return value.trim();
    problems.push(`${where}${key} is not text (put quotes around it if it is a number)`);
  }

  function range(value: string | undefined, where: string) {
    if (value !== undefined && semver.validRange(value) === null) {
      problems.push(`${where} "${value}" is not a semver range`);
    }

    return value;
  }

  function url(fields: Fields, key: string, where: string): string | undefined {
    const value = fields[key];

    if (value === undefined || isUrl(value)) return value;
    problems.push(`${where}${key} is not a URL`);
  }

  unknownKeys(data, entryKeys, "");

  const title = text(data, "title");
  const stage = stages.find((name) => name === data["stage"]);

  if (!title) problems.push("title is missing");
  if (!stage) problems.push(`stage is not one of: ${stages.join(", ")}`);

  const messages = list(data, "messages").map((message, index): Message | undefined => {
    const where = `messages[${index}].`;

    if (!isFields(message)) return void problems.push(`messages[${index}] has no fields`);
    unknownKeys(message, messageKeys, where);

    const messageText = text(message, "text", where);
    const name = text(message, "package", where);

    if (!messageText) problems.push(`${where}text is missing`);
    if (!name) problems.push(`${where}package is missing`);
    if (messageText && !messageText.replaceAll(/\$\{[^}]*\}/g, "").trim()) {
      problems.push(`${where}text has only placeholders`);
    }

    return {
      text: messageText ?? "",
      package: name ?? "",
      versions: range(text(message, "versions", where), `${where}versions`),
      source: url(message, "source", where),
      note: text(message, "note", where),
    };
  });

  if (messages.length === 0) problems.push("messages is empty");

  const fixes = list(data, "fixes").map((fix, index): Fix | undefined => {
    const where = `fixes[${index}].`;

    if (!isFields(fix)) return void problems.push(`fixes[${index}] has no fields`);
    unknownKeys(fix, fixKeys, where);

    const kind = (Object.keys(required) as FixKind[]).find((name) => name === fix["kind"]);

    if (!kind) {
      return void problems.push(`${where}kind is not one of: ${Object.keys(required).join(", ")}`);
    }

    for (const key of required[kind]) {
      if (fix[key] === undefined) problems.push(`${where}${key} is missing (${kind} needs it)`);
    }

    const steps = text(fix, "steps", where);
    const packages = fix["packages"];
    let ranges: Record<string, string> | undefined;

    if (packages !== undefined) {
      if (isFields(packages) && Object.values(packages).every(isText)) {
        ranges = packages as Record<string, string>;
        for (const [name, value] of Object.entries(ranges)) {
          range(value, `${where}packages.${name}`);
        }
      } else {
        problems.push(`${where}packages is not a map of package names to quoted versions`);
      }
    }

    return {
      kind,
      when: text(fix, "when", where),
      package: text(fix, "package", where),
      version: range(text(fix, "version", where), `${where}version`),
      packages: ranges,
      parent: text(fix, "parent", where),
      replacement: text(fix, "replacement", where),
      url: url(fix, "url", where),
      steps: steps && markdown(steps),
    };
  });

  if (fixes.length === 0) problems.push("fixes is empty");

  const awaiting = list(data, "awaiting").map((item, index): Awaited | undefined => {
    const where = `awaiting[${index}].`;

    if (!isFields(item)) return void problems.push(`awaiting[${index}] has no fields`);
    unknownKeys(item, ["release", "checked", "note", "pulls"], where);

    const release = text(item, "release", where);
    const checked = text(item, "checked", where);
    const note = text(item, "note", where);

    if (item["release"] === undefined) problems.push(`${where}release is missing`);
    if (!checked || !isDay(checked)) problems.push(`${where}checked is not a "YYYY-MM-DD" date`);

    const pulls = list(item, "pulls", where).map((pull, pullIndex): Link | undefined => {
      const pullWhere = `${where}pulls[${pullIndex}]`;

      if (!isFields(pull)) return void problems.push(`${pullWhere} has no fields`);
      unknownKeys(pull, ["title", "url"], `${pullWhere}.`);

      const pullTitle = text(pull, "title", `${pullWhere}.`);
      const href = text(pull, "url", `${pullWhere}.`);

      if (!pullTitle || !href) {
        return void problems.push(`${pullWhere}.title and url are both needed`);
      }

      if (!pullPattern.test(href)) {
        problems.push(`${pullWhere}.url is not the URL of a GitHub pull request`);
      }

      return { title: pullTitle, url: href };
    });

    if (pulls.length === 0) problems.push(`${where}pulls is empty`);

    return {
      release: release ?? "",
      checked: checked ?? "",
      note: note && markdown(note),
      pulls: pulls.filter((pull) => pull !== undefined),
    };
  });

  /** Reads the packages that an app has and doesn't have, for `affects` and `conflicts`. */
  function affected(item: Fields, where: string): Affected | undefined {
    const { packages } = item;
    const without = list(item, "without", where).filter(isText);

    if (!isFields(packages) || !Object.values(packages).every(isText)) {
      return void problems.push(
        `${where}packages is not a map of package names to quoted versions`,
      );
    }

    const ranges = packages as Record<string, string>;

    for (const [name, value] of Object.entries(ranges)) range(value, `${where}packages.${name}`);

    return { packages: ranges, without };
  }

  const affects = list(data, "affects").map((item, index): Affected | undefined => {
    const where = `affects[${index}].`;

    if (!isFields(item)) return void problems.push(`affects[${index}] has no fields`);
    unknownKeys(item, ["packages", "without"], where);

    const found = affected(item, where);

    if (found && Object.keys(found.packages).length === 0) {
      problems.push(`${where}packages is empty`);
    }

    return found;
  });

  const conflicts = list(data, "conflicts").map((item, index): Conflict | undefined => {
    const where = `conflicts[${index}].`;

    if (!isFields(item)) return void problems.push(`conflicts[${index}] has no fields`);
    unknownKeys(item, ["packages", "without", "note"], where);

    const found = affected(item, where);

    if (!found) return;

    if (Object.keys(found.packages).length < (found.without.length > 0 ? 1 : 2)) {
      problems.push(`${where}packages needs two packages, or one and a "without"`);
    }

    return { ...found, note: text(item, "note", where) };
  });

  const reproductions = list(data, "reproductions").map((item, index): Reproduction | undefined => {
    const where = `reproductions[${index}].`;

    if (!isFields(item)) return void problems.push(`reproductions[${index}] has no fields`);
    unknownKeys(item, ["title", "packages", "project", "files", "run", "result"], where);

    const { packages, files = {} } = item;
    const project = text(item, "project", where);
    const run = text(item, "run", where);
    const result = text(item, "result", where);

    if (item["project"] === undefined) problems.push(`${where}project is missing`);
    if (item["run"] === undefined) problems.push(`${where}run is missing`);

    if (!isFields(files) || !Object.values(files).every((content) => typeof content === "string")) {
      return void problems.push(`${where}files is not a map of paths to file contents`);
    }

    for (const path of Object.keys(files)) {
      if (path.startsWith("/") || path.split("/").includes("..")) {
        problems.push(`${where}files.${path} is not a path inside of the project`);
      }
    }

    if (!isFields(packages) || Object.keys(packages).length === 0) {
      return void problems.push(`${where}packages is not a map of package names to exact versions`);
    }

    for (const [name, version] of Object.entries(packages)) {
      if (!isText(version) || semver.valid(version) === null) {
        problems.push(`${where}packages.${name} is not an exact version, such as "1.2.3"`);
      }
    }

    return {
      title: text(item, "title", where),
      packages: packages as Record<string, string>,
      project: project ?? "",
      files: Object.entries(files as Record<string, string>).map(([path, content]) => ({
        path,
        content: content.trimEnd(),
      })),
      run: run ?? "",
      result: result && markdown(result),
    };
  });

  const links = list(data, "links").map((link, index): Link | undefined => {
    const where = `links[${index}].`;

    if (!isFields(link)) return void problems.push(`links[${index}] has no fields`);
    unknownKeys(link, ["title", "url"], where);

    const linkTitle = text(link, "title", where);
    const href = url(link, "url", where);

    if (!linkTitle || !href) return void problems.push(`${where}title and url are both needed`);

    return { title: linkTitle, url: href };
  });

  const related = list(data, "related").filter((name): name is string => {
    if (isText(name)) return true;
    problems.push("related has an item that is not a file name");

    return false;
  });

  if (problems.length > 0 || !title || !stage) throw new EntryError(file, problems);

  return {
    slug,
    title,
    stage,
    messages: messages.filter((message) => message !== undefined),
    fixes: fixes.filter((fix) => fix !== undefined),
    awaiting: awaiting.filter((item) => item !== undefined),
    affects: affects.filter((item) => item !== undefined),
    conflicts: conflicts.filter((item) => item !== undefined),
    reproductions: reproductions.filter((item) => item !== undefined),
    related,
    links: links.filter((link) => link !== undefined),
    body: markdown(body),
  };
}
