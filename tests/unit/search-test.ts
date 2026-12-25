import { module, test } from "qunit";

import { createSearch } from "#utils/search.ts";

import type { ErrorSummary } from "#app/types.ts";

function error(slug: string, packageName: string, ...texts: string[]): ErrorSummary {
  return {
    slug,
    title: `Title of ${slug}`,
    stage: "runtime",
    messages: texts.map((text) => ({ text, package: packageName })),
    fixes: ["change-code"],
    affects: [],
    conflicts: [],
  };
}

const search = createSearch([
  error(
    "resolve",
    "ember-source",
    "Attempted to resolve `${name}`, which was expected to be a component, but nothing was found.",
    "Attempted to resolve `${name}`, which was expected to be a helper, but nothing was found.",
  ),
  error("inject", "ember-source", 'Importing `inject` from "@ember/service" is deprecated.'),
  error(
    "no-matching-version",
    "pnpm",
    "ERR_PNPM_NO_MATCHING_VERSION  No matching version found for ${spec}",
  ),
  error("short", "vite", "${name} failed"),
]);

function slugs(query: string) {
  return search(query).map((result) => result.error.slug);
}

module("Unit | search", function () {
  test("an empty search lists every error", function (assert) {
    assert.deepEqual(slugs("  "), ["resolve", "inject", "no-matching-version", "short"]);
  });

  test("a pasted log finds the error inside it", function (assert) {
    const log = `
      Uncaught (in promise) Error: Attempted to resolve \`my-thing\`, which was expected to be
      a helper, but nothing was found.
          at lookup (http://localhost:4200/assets/vendor.js:1234:56)
    `;

    const [first] = search(log);

    assert.strictEqual(first?.error.slug, "resolve");
    assert.true(first?.message.text.includes("a helper"), "it picks the wording that matches");
  });

  test("terminal colors and quote style do not matter", function (assert) {
    assert.strictEqual(
      slugs(
        "\u001b[31mERR_PNPM_NO_MATCHING_VERSION\u001b[39m  No matching version found for ember@99",
      )[0],
      "no-matching-version",
    );
    assert.strictEqual(
      slugs("importing 'inject' from '@ember/service' is deprecated.")[0],
      "inject",
    );
  });

  test("part of an error text finds it", function (assert) {
    assert.deepEqual(slugs("which was expected to be"), ["resolve"]);
    assert.deepEqual(slugs("ERR_PNPM_NO"), ["no-matching-version"]);
  });

  test("a match in the title comes before a match in the text", function (assert) {
    const [first] = createSearch([
      error("in-text", "ember-source", "Something about inject"),
      {
        ...error("in-title", "ember-source", "Something else"),
        title: "The `inject` export is gone",
      },
    ])("inject");

    assert.strictEqual(first?.error.slug, "in-title");
  });

  test("words in another order find it", function (assert) {
    assert.strictEqual(slugs("deprecated inject service")[0], "inject");
  });

  test("a text with little fixed content does not match every log", function (assert) {
    assert.false(slugs("Something unrelated to all of this failed").includes("short"));
  });

  test("nothing matches unrelated text", function (assert) {
    assert.deepEqual(slugs("quantum flux capacitor"), []);
  });
});
