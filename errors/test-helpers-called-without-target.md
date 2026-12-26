---
title: "A test helper was called without an element or selector"
stage: test
messages:
  - text: "Must pass an element, selector, or descriptor to `${helper}`."
    package: "@ember/test-helpers"
    versions: ">=3.3.0"
  - text: "Must pass an element or selector to `${helper}`."
    package: "@ember/test-helpers"
    versions: "<3.3.0"
fixes:
  - kind: change-code
    steps: |
      The value that the test passes is `undefined` or `null`. Often it comes from a `querySelector` or a list that found nothing:

      ```diff
      -await click(document.querySelectorAll(".row")[1]);
      +await click(".row:nth-of-type(2)");
      ```

      With a selector, the message names the element that is missing.
reproductions:
  - packages:
      ember-source: "7.5.0"
      "@ember/test-helpers": "5.8.1"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 @ember/test-helpers@5.8.1
    files:
      tests/unit/example-test.js: |
        import { module, test } from "qunit";
        import { setupRenderingTest } from "ember-qunit";
        import { click, findAll } from "@ember/test-helpers";

        module("example", function (hooks) {
          setupRenderingTest(hooks);

          test("click", async function (assert) {
            await click(findAll(".row")[1]);
            assert.ok(true);
          });
        });
    run: pnpm test
related:
  - test-helpers-element-not-found
---

The element is usually missing because of an earlier error, such as a request that failed. Look at the browser log of the same test first.
