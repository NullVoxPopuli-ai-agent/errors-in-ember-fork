import { click, fillIn, findAll, render, select, triggerEvent } from "@ember/test-helpers";
import { module, test } from "qunit";
import { setupRenderingTest } from "ember-qunit";

import { ErrorSearch } from "#components/error-search.gts";

import type { Blueprints, ErrorSummary } from "#app/types.ts";

function error(slug: string, versions: string): ErrorSummary {
  return {
    slug,
    title: slug,
    stage: "build",
    messages: [{ text: `Text of ${slug}`, package: "ember-source", versions }],
    fixes: ["change-code"],
    affects: [],
    conflicts: [],
  };
}

const errors = [
  {
    ...error("old", "<4.0.0"),
    conflicts: [{ packages: { "ember-source": "<4.0.0", "ember-cli": ">=5.0.0" }, without: [] }],
  },
  error("new", ">=5.0.0"),
];

const blueprints: Blueprints = {
  lookedUp: ["ember-source"],
  blueprints: [
    {
      blueprint: "ember-cli",
      version: "3.28.6",
      direct: { "ember-source": "~3.28.8" },
      indirect: {},
    },
    {
      blueprint: "ember-cli",
      version: "5.12.0",
      direct: { "ember-source": "~5.12.0" },
      indirect: {},
    },
  ],
};

const blueprintSelect = "label:nth-child(3) select";

function titles() {
  return findAll("li a span:first-child").map((title) => title.textContent.trim());
}

function choose(content: string) {
  return triggerEvent("input[type=file]", "change", {
    files: [new File([content], "package.json")],
  });
}

module("Rendering | ErrorSearch", function (hooks) {
  setupRenderingTest(hooks);

  hooks.beforeEach(async function () {
    await render(
      <template><ErrorSearch @errors={{errors}} @blueprints={{blueprints}} /></template>,
    );
  });

  hooks.afterEach(function () {
    const url = new URL(window.location.href);

    url.searchParams.delete("blueprint");
    url.searchParams.delete("q");
    window.history.replaceState(window.history.state, "", url);
  });

  test("a blueprint leaves only its errors, and is in the URL", async function (assert) {
    assert.deepEqual(titles(), ["old", "new"]);

    await select(blueprintSelect, "ember-cli@5.12.0");

    assert.deepEqual(titles(), ["new"]);
    assert
      .dom("[role=status]")
      .includesText("1 error that can affect projects made with ember-cli 5.12.0.");
    assert.true(window.location.search.includes("blueprint=ember-cli%405.12.0"));
    assert.dom("#conflicts").doesNotExist();
  });

  test("a package.json leaves only its errors, and shows its conflicts", async function (assert) {
    await select(blueprintSelect, "ember-cli@5.12.0");
    await choose('{"devDependencies":{"ember-source":"~3.28.0","ember-cli":"~5.1.0"}}');

    assert.dom(blueprintSelect).hasValue("");
    assert.dom("section li").exists({ count: 1 });
    assert.dom("section li").includesText("ember-source ~3.28.0").includesText("Incompatible: old");
    assert.dom("[role=status]").includesText("1 error that can affect package.json.");

    await click("[role=status] + button");

    assert.dom("section").doesNotExist();
    assert.dom("[role=status]").hasText("2 errors");
  });

  test("a search says when the project hides a match", async function (assert) {
    await select(blueprintSelect, "ember-cli@5.12.0");
    await fillIn("textarea", "Text of old");

    assert.deepEqual(titles(), ["new"]);
    assert.dom("[role=status]").includesText("The best match for this text, old, should not");

    await fillIn("textarea", "Text of new");

    assert.dom("[role=status]").doesNotIncludeText("The best match");
  });

  test("a file that is not a package.json shows a problem", async function (assert) {
    await choose("nope");

    assert.dom("[role=alert]").includesText("not valid JSON");
    assert.deepEqual(titles(), ["old", "new"]);
  });
});
