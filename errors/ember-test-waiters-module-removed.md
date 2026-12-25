---
title: "The `ember-test-waiters` module was removed"
stage: test
messages:
  - text: "Could not find module `ember-test-waiters` imported from `${origin}`"
    package: loader.js
    note: "With `@ember/test-waiters` 4.0.0 or newer. In a test file, the test is named `TestLoader Failures: ${module}: could not be loaded`."
  - text: "Importing from ember-test-waiters is deprecated. Please import from @ember/test-waiters"
    package: "@ember/test-waiters"
    versions: ">=2.2.0 <4.0.0"
    note: "A deprecation warning."
fixes:
  - kind: change-code
    steps: |
      Use the new name:

      ```diff
      -import { waitForPromise } from "ember-test-waiters";
      +import { waitForPromise } from "@ember/test-waiters";
      ```
  - kind: pin-dependency
    when: The import is in an addon that you can't upgrade
    package: "@ember/test-waiters"
    version: "3.1.0"
conflicts:
  - packages:
      "@ember/test-waiters": ">=4.0.0"
      "@ember/test-helpers": "<3.0.0"
reproductions:
  - packages:
      "@ember/test-waiters": "4.1.2"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@6.4.0 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev @ember/test-waiters@4.1.2
    files:
      tests/unit/example-test.js: |
        import { module, test } from 'qunit';
        import { buildWaiter } from 'ember-test-waiters';

        const waiter = buildWaiter('my-app:example');

        module('Unit | example', function () {
          test('it waits', function (assert) {
            waiter.endAsync(waiter.beginAsync());
            assert.ok(true);
          });
        });
    run: "npx ember test"
    result: "The command does not exit after the tests. Stop it with Ctrl+C."
related:
  - test-waiters-multiple-copies
  - could-not-find-module
---

The package was renamed from `ember-test-waiters` to `@ember/test-waiters` in 2.2. Versions 2 and 3 had its modules under both names, and version 4 has only the new one.
