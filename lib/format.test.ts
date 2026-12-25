import assert from "node:assert/strict";
import { test } from "node:test";

import { EntryError, parseEntry } from "./format.ts";

const valid = `---
title: Something broke
stage: build
messages:
  - text: "Can't find \${thing}"
    package: ember-cli
    versions: ">=5.0.0 <6.0.0"
fixes:
  - kind: pin-dependency
    package: dep
    version: "1.2.3"
    steps: |
      Then \`pnpm install\`.
---

Because of **reasons**.
`;

function problems(source: string, slug = "an-error") {
  try {
    parseEntry(slug, source);
  } catch (error) {
    if (error instanceof EntryError) return error.problems;
    throw error;
  }

  return [];
}

void test("reads an entry, and renders its Markdown", () => {
  const entry = parseEntry("an-error", valid);

  assert.equal(entry.title, "Something broke");
  assert.equal(entry.messages[0]?.text, "Can't find ${thing}");
  assert.equal(entry.fixes[0]?.steps, "<p>Then <code>pnpm install</code>.</p>\n");
  assert.equal(entry.body, "<p>Because of <strong>reasons</strong>.</p>\n");
});

void test("marks the lines of a diff, and escapes them", () => {
  const { body } = parseEntry("an-error", `${valid}\n\`\`\`diff\n-<A />\n+<B />\n\`\`\`\n`);

  assert.match(body, /<span class="removed">-&lt;A \/&gt;<\/span>/);
  assert.match(body, /<span class="added">\+&lt;B \/&gt;<\/span>/);
});

void test("reports every problem at once", () => {
  const source = valid
    .replace("stage: build", "stage: never")
    .replace(">=5.0.0 <6.0.0", "five")
    .replace('version: "1.2.3"', "version: 1.2");

  assert.deepEqual(problems(source), [
    "stage is not one of: install, build, types, lint, boot, runtime, test",
    'messages[0].versions "five" is not a semver range',
    "fixes[0].version is not text (put quotes around it if it is a number)",
  ]);
});

void test("reports fields that a fix needs, and fields that do not exist", () => {
  const source = valid.replace("package: dep\n", "pakage: dep\n");

  assert.deepEqual(problems(source), [
    'fixes[0].unknown field "pakage"',
    "fixes[0].package is missing (pin-dependency needs it)",
  ]);
});

void test("reads awaited releases", () => {
  const add = (yaml: string) => valid.replace("fixes:", `awaiting:\n${yaml}\nfixes:`);
  const good = `
  - release: A new \`dep\`
    checked: "2026-12-25"
    note: Use \`old\` until then.
    pulls:
      - title: Fix it
        url: https://github.com/some/dep/pull/12`;

  assert.deepEqual(parseEntry("an-error", valid).awaiting, []);
  assert.deepEqual(parseEntry("an-error", add(good)).awaiting, [
    {
      release: "A new `dep`",
      checked: "2026-12-25",
      note: "<p>Use <code>old</code> until then.</p>\n",
      pulls: [{ title: "Fix it", url: "https://github.com/some/dep/pull/12" }],
    },
  ]);
  assert.deepEqual(problems(add(good.replace("12-25", "02-30").replace("/pull/", "/issues/"))), [
    'awaiting[0].checked is not a "YYYY-MM-DD" date',
    "awaiting[0].pulls[0].url is not the URL of a GitHub pull request",
  ]);
  assert.deepEqual(problems(add("  - note: Nothing else")), [
    "awaiting[0].release is missing",
    'awaiting[0].checked is not a "YYYY-MM-DD" date',
    "awaiting[0].pulls is empty",
  ]);
});

void test("reads reproductions", () => {
  const add = (yaml: string) => valid.replace("fixes:", `reproductions:\n${yaml}\nfixes:`);
  const good = `
  - packages: { ember-cli: "5.1.0" }
    project: npx ember-cli@5.1.0 new repro
    files:
      app/a.js: |
        let a;
    run: npx ember build
    result: See \`dist\`.`;

  assert.deepEqual(parseEntry("an-error", valid).reproductions, []);
  assert.deepEqual(parseEntry("an-error", add(good)).reproductions, [
    {
      title: undefined,
      packages: { "ember-cli": "5.1.0" },
      project: "npx ember-cli@5.1.0 new repro",
      files: [{ path: "app/a.js", content: "let a;" }],
      run: "npx ember build",
      result: "<p>See <code>dist</code>.</p>\n",
    },
  ]);
  assert.deepEqual(
    problems(add(good.replace('"5.1.0"', '"^5.1.0"').replace("app/a.js", "../a.js"))),
    [
      "reproductions[0].files.../a.js is not a path inside of the project",
      'reproductions[0].packages.ember-cli is not an exact version, such as "1.2.3"',
    ],
  );
  assert.deepEqual(problems(add("  - title: Nothing else")), [
    "reproductions[0].project is missing",
    "reproductions[0].run is missing",
    "reproductions[0].packages is not a map of package names to exact versions",
  ]);
});

void test("reads conflicts, which need more than one condition", () => {
  const add = (yaml: string) => valid.replace("fixes:", `conflicts:\n${yaml}\nfixes:`);

  assert.deepEqual(parseEntry("an-error", valid).conflicts, []);
  assert.deepEqual(
    parseEntry(
      "an-error",
      add('  - packages: { a: ">=2", b: "<3" }\n  - { packages: { a: "1" }, without: [b] }'),
    ).conflicts,
    [
      { packages: { a: ">=2", b: "<3" }, without: [], note: undefined },
      { packages: { a: "1" }, without: ["b"], note: undefined },
    ],
  );
  assert.deepEqual(problems(add('  - packages: { a: "new" }')), [
    'conflicts[0].packages.a "new" is not a semver range',
    'conflicts[0].packages needs two packages, or one and a "without"',
  ]);
});

void test("reads the apps that an error affects", () => {
  const add = (yaml: string) => valid.replace("fixes:", `affects:\n${yaml}\nfixes:`);

  assert.deepEqual(parseEntry("an-error", valid).affects, []);
  assert.deepEqual(parseEntry("an-error", add('  - packages: { a: "<3" }')).affects, [
    { packages: { a: "<3" }, without: [] },
  ]);
  assert.deepEqual(problems(add('  - packages: { a: "new" }\n  - { packages: {}, note: x }')), [
    'affects[0].packages.a "new" is not a semver range',
    'affects[1].unknown field "note"',
    "affects[1].packages is empty",
  ]);
});

void test("needs a body and a kebab-case name", () => {
  assert.deepEqual(problems(valid.replace("Because of **reasons**.", ""), "An_Error"), [
    "file name is not kebab-case",
    "has no body: say why the error happens",
  ]);
});
