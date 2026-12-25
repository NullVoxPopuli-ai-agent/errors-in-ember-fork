import { click, currentURL, fillIn, select, visit } from "@ember/test-helpers";
import { module, test } from "qunit";
import { setupApplicationTest } from "ember-qunit";

import errors from "virtual:errors";

module("Application | search", function (hooks) {
  setupApplicationTest(hooks);

  hooks.afterEach(function () {
    const url = new URL(window.location.href);

    for (const name of ["q", "package", "fix"]) url.searchParams.delete(name);
    window.history.replaceState(window.history.state, "", url);
  });

  test("from a pasted error to its fix", async function (assert) {
    await visit("/");
    assert.dom("ul a").exists({ count: errors.length });

    await fillIn(
      "textarea",
      "Error: Attempted to resolve `foo`, which was expected to be a helper, but nothing was found.",
    );
    assert.dom("li:first-child a code").includesText("expected to be a helper");
    assert.true(new URL(window.location.href).searchParams.get("q")?.includes("foo"));

    await click("li:first-child a");
    assert.strictEqual(currentURL(), "/errors/attempted-to-resolve-nothing-was-found");
    assert.dom("h2").exists();
  });

  test("filters narrow the list", async function (assert) {
    await visit("/");
    await select("label:nth-child(2) select", "install-polyfill");

    const expected = errors.filter((error) => error.fixes.includes("install-polyfill"));

    assert.dom("ul a").exists({ count: expected.length });
    assert.dom("[role=status]").includesText(String(expected.length));
  });

  test("an unknown error leads to the not found page", async function (assert) {
    await visit("/errors/nope");
    assert.dom("h1").hasText("There is no page here");
  });
});
