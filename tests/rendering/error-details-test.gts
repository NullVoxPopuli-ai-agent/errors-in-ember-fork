import { findAll, render } from "@ember/test-helpers";
import { module, test } from "qunit";
import { setupRenderingTest } from "ember-qunit";

import { ErrorDetails } from "#components/error-details.gts";

import type { ErrorEntry } from "#app/types.ts";

const entry: ErrorEntry = {
  slug: "an-error",
  title: "`thing` is missing",
  stage: "build",
  messages: [
    { text: "Can't find ${thing}\n  in the app", package: "ember-cli", versions: ">=5.0.0" },
    { text: "Cannot find ${thing}", package: "ember-cli", versions: "<5.0.0", note: "Old wording" },
  ],
  fixes: [
    { kind: "pin-dependency", package: "dep", version: "1.2.3", when: "It is indirect" },
    { kind: "change-code", steps: "<p>Import <code>thing</code></p>" },
  ],
  awaiting: [
    {
      release: "`dep` 2",
      checked: "2026-12-25",
      note: "<p>Use 1 until then</p>",
      pulls: [{ title: "Release 2", url: "https://github.com/some/dep/pull/12" }],
    },
  ],
  affects: [],
  conflicts: [],
  reproductions: [
    {
      packages: { "ember-cli": "5.1.0", vite: "8.0.0" },
      project: "make it",
      files: [{ path: "app/a.js", content: "let a;" }],
      run: "run it",
      result: "<p>Look</p>",
    },
    {
      title: "In `tests`",
      packages: { "ember-cli": "5.1.0" },
      project: "make it",
      files: [],
      run: "test it",
    },
  ],
  related: [],
  links: [{ title: "Guide", url: "https://example.com/" }],
  body: "<p>Because of <em>reasons</em></p>",
};

module("Rendering | ErrorDetails", function (hooks) {
  setupRenderingTest(hooks);

  test("it shows the wordings, the cause and the fixes", async function (assert) {
    await render(<template><ErrorDetails @entry={{entry}} /></template>);

    assert.dom("h1").hasText("thing is missing");
    assert.dom("h1 code").hasText("thing");

    const messages = findAll("pre");

    assert.strictEqual(messages[0]?.textContent, "Can't find thing\n  in the app");
    assert.dom("var").exists({ count: 2 });
    assert.dom().includesText(">=5.0.0").includesText("Old wording");
    assert.dom("em").hasText("reasons");
    assert.dom("ol > li").exists({ count: 2 });
    assert.dom("ol > li:first-child").includesText("Pin a dependency: dep");
    assert.dom("ol > li:first-child figure").exists({ count: 3 });
    assert.dom("ol > li:last-child").includesText("Import thing");
  });

  test("the contents and the jump link lead to parts of the page", async function (assert) {
    await render(<template><ErrorDetails @entry={{entry}} /></template>);

    assert.dom("header a").hasText("Jump to solution").hasAttribute("href", "#solution");

    const links = findAll("nav a");

    assert.deepEqual(
      links.map((link) => link.textContent),
      [
        "What you see",
        "Why it happens",
        "Solution",
        "It is indirect",
        "Change code",
        "Waiting for a release",
        "Reproduction steps",
        "Read more",
      ],
    );

    for (const link of [...links, ...findAll("header a")]) {
      assert.dom(link.getAttribute("href")).exists();
    }
  });

  test("awaited releases link to their pull requests, and are optional", async function (assert) {
    await render(<template><ErrorDetails @entry={{entry}} /></template>);

    assert.dom("#waiting-for-a-release + ul h3").hasText("dep 2");
    assert
      .dom("#waiting-for-a-release + ul")
      .includesText("Use 1 until then")
      .includesText("2026-12-25");
    assert
      .dom("#waiting-for-a-release + ul a")
      .hasText("Release 2")
      .hasAttribute("href", "https://github.com/some/dep/pull/12");

    const without = { ...entry, awaiting: [] };

    await render(<template><ErrorDetails @entry={{without}} /></template>);

    assert.dom("#waiting-for-a-release").doesNotExist();
  });

  test("reproduction steps are collapsed, and optional", async function (assert) {
    await render(<template><ErrorDetails @entry={{entry}} /></template>);

    assert.dom("details").exists({ count: 2 }).doesNotHaveAttribute("open");
    assert.dom("details:first-of-type summary").hasText("With ember-cli 5.1.0, vite 8.0.0");
    assert.dom("details:last-of-type summary").hasText("In tests, with ember-cli 5.1.0");

    assert.dom("details:first-of-type figure").exists({ count: 3 });
    assert
      .dom("details:first-of-type figure:nth-of-type(2)")
      .includesText("app/a.js")
      .includesText("let a;");
    assert.dom("details:last-of-type figure").exists({ count: 2 });

    const without = { ...entry, reproductions: [] };

    await render(<template><ErrorDetails @entry={{without}} /></template>);

    assert.dom("details").doesNotExist();
    assert.dom("#reproduction-steps").doesNotExist();
  });
});
