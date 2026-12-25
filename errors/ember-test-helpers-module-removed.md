---
title: "The `ember-test-helpers` module was removed"
stage: test
messages:
  - text: "Could not find module `ember-test-helpers/wait` imported from `${origin}`"
    package: loader.js
    note: "With `@ember/test-helpers` 2.0.0 or newer. The test is named `TestLoader Failures: ${module}: could not be loaded`."
  - text: "Could not find module `ember-test-helpers/has-ember-version` imported from `${origin}`"
    package: loader.js
    note: "With `@ember/test-helpers` 3.0.0 or newer."
fixes:
  - kind: change-code
    steps: |
      Use `settled` from `@ember/test-helpers`:

      ```diff
      -import wait from "ember-test-helpers/wait";
      +import { settled } from "@ember/test-helpers";

      -await wait();
      +await settled();
      ```

      For other imports from `ember-test-helpers`, change the name of the package to `@ember/test-helpers`.
  - kind: change-code
    when: "The import is `has-ember-version`"
    steps: |
      Use `@embroider/macros`:

      ```js
      import { dependencySatisfies } from "@embroider/macros";

      if (dependencySatisfies("ember-source", ">=3.28.0")) {
      }
      ```
reproductions:
  - title: "wait"
    packages:
      "@ember/test-helpers": "2.9.6"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev @ember/test-helpers@2.9.6
    files:
      tests/unit/example-test.js: |
        import { module, test } from 'qunit';
        import wait from 'ember-test-helpers/wait';

        module('Unit | example', function () {
          test('it waits', async function (assert) {
            await wait();
            assert.ok(true);
          });
        });
    run: "npx ember test"
    result: "The command does not exit after the tests. Stop it with Ctrl+C."
  - title: "has-ember-version"
    packages:
      "@ember/test-helpers": "3.3.1"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@5.4.0 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev @ember/test-helpers@3.3.1
    files:
      tests/unit/example-test.js: |
        import { module, test } from 'qunit';
        import hasEmberVersion from 'ember-test-helpers/has-ember-version';

        module('Unit | example', function () {
          test('it works', function (assert) {
            assert.ok(hasEmberVersion(3, 28));
          });
        });
    run: "npx ember test"
    result: "The command does not exit after the tests. Stop it with Ctrl+C."
related:
  - ember-qunit-legacy-apis-removed
  - could-not-find-module
links:
  - title: Migration guide
    url: https://github.com/emberjs/ember-qunit/blob/main/docs/migration.md
---

`ember-test-helpers` is the old name of `@ember/test-helpers`. Version 1 had its modules under both names. Version 2 dropped the old name for all of them except `has-ember-version`, and ember-qunit 5 needs version 2. Version 3 removed that last one.
