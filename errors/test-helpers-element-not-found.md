---
title: "A test helper can't find its element"
stage: test
messages:
  - text: "Element not found when calling `${helper}('${selector}')`."
    package: "@ember/test-helpers"
    versions: ">=0.7.27"
    note: "From `click`, `fillIn`, `focus`, `triggerEvent` and other helpers."
  - text: 'waitFor timed out waiting for selector "${selector}"'
    package: "@ember/test-helpers"
    versions: ">=0.7.27"
fixes:
  - kind: change-code
    when: Many tests fail at once, such as after an upgrade
    steps: |
      The page did not render. Look for an earlier error in the output of the same test, under `browser log`, or run one test in the browser and read the console. `Error while processing route` and `Error occurred: - While rendering` lead to the real cause.
  - kind: change-code
    when: Only this test fails
    steps: |
      Check the selector, and check that the element is there at that moment. `await` each helper, and use `await waitFor("…")` for something that appears after a timer or a request that Ember does not track:

      ```js
      await waitFor("[data-test-save]");
      await click("[data-test-save]");
      ```

      `waitFor` gives up after one second. `waitFor(selector, { timeout: 5000 })` waits longer.
reproductions:
  - packages:
      "@ember/test-helpers": "5.8.1"
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 @ember/test-helpers@5.8.1
    files:
      tests/integration/save-test.gjs: |
        import { module, test } from "qunit";
        import { setupRenderingTest } from "my-app/tests/helpers";
        import { click, render, waitFor } from "@ember/test-helpers";

        module("Integration | save", function (hooks) {
          setupRenderingTest(hooks);

          test("click", async function (assert) {
            await render(<template><p>Loading</p></template>);
            await click("[data-test-save]");
            assert.ok(true);
          });

          test("waitFor", async function (assert) {
            await render(<template><p>Loading</p></template>);
            await waitFor("[data-test-save]");
            assert.ok(true);
          });
        });
    run: pnpm test
related:
  - error-while-processing-route
  - render-error-aftermath
---

The helpers search inside the part of the test page where the app renders. They fail when nothing matches.

The message names the selector, but the selector is often fine. When a route or a component throws, the page stays empty, and the next helper is the first thing that notices.
