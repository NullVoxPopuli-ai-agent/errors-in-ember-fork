---
title: "No tests run after the upgrade to ember-qunit 9"
stage: test
messages:
  - text: "No tests were run."
    package: qunit
    note: "In a classic app, with ember-qunit 9.0.0 or newer. The app itself works."
  - text: "# tests 0"
    package: testem
    note: "With qunit 3, `ember test` prints this and passes, although no test ran. The page in the browser has the error."
fixes:
  - kind: change-code
    steps: |
      Load the tests in `tests/test-helper.js`, before `start()`:

      ```js
      import { loadTests } from "ember-qunit/test-loader";
      import { start } from "ember-qunit";

      // setApplication(...) and setup(QUnit.assert) stay here

      loadTests();
      start();
      ```

      Only do this together with the upgrade. In ember-qunit 8, `start()` loads the tests as well, so every test runs twice.

      ember-qunit 9 also stopped checking `Ember.onerror` by itself. To keep that test, call `setupEmberOnerrorValidation()` from `ember-qunit` before `loadTests()`.
  - kind: change-config
    when: You have qunit 3
    steps: |
      Set `fail_on_zero_tests: true` in `testem.js` (`testem.cjs` in some apps). `ember test` then fails when no test ran. It doesn't load the tests, so you still need `loadTests()`.
  - kind: realign-dependencies
    when: You want to keep the test helper as it is
    packages:
      "ember-qunit": "^8.1.1"
affects:
  - packages:
      "ember-qunit": "*"
    without: ["vite"]
reproductions:
  - packages:
      ember-qunit: "9.3.0"
      "@ember/test-helpers": "5.8.1"
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      pnpm dlx ember-cli@5.12.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@5.12.0 ember-cli@5.12.0 ember-qunit@9.3.0 @ember/test-helpers@5.8.1
    run: pnpm ember test
related:
  - testem-cannot-detect-test-framework
  - ember-qunit-unmet-peer-dependencies
---

Up to ember-qunit 8, `start()` also loaded every test module. ember-qunit 9 no longer does, because Vite apps import their tests in another way. A classic app has to call `loadTests()` itself.
