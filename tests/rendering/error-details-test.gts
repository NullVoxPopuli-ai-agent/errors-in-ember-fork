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
});
