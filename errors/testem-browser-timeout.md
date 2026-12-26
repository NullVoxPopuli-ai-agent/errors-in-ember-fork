---
title: "testem: the browser stopped answering during the tests"
stage: test
messages:
  - text: "Browser timeout exceeded: ${seconds}s"
    package: "testem"
    versions: ">=2.2.0"
fixes:
  - kind: change-code
    steps: |
      The next line of the output, `Error while executing test`, names the test. Look in it, and in the code it runs, for:

      - a loop that does not end, such as a render that changes its own state
      - a change of `window.location`, a form that submits, or a link without a route, which all leave the tests page
  - kind: change-config
    when: "The test is only slow"
    steps: |
      Raise `browser_disconnect_timeout` in `testem.cjs` or `testem.js`. It is in seconds, and the default is 10.
reproductions:
  - packages:
      ember-source: "7.5.0"
      testem: "3.21.5"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 testem@3.21.5
    files:
      tests/unit/example-test.js: |
        import { module, test } from "qunit";

        module("example", function () {
          test("leaves the page", async function (assert) {
            window.location.href = "/";
            await new Promise((resolve) => setTimeout(resolve, 60000));
            assert.ok(true);
          });
        });
    run: pnpm test
related:
  - testem-browser-failed-to-connect
---

testem lost the connection to the tests page. The tests after this one do not run, so the count of tests is too low as well.
