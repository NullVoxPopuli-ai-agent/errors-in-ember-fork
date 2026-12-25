---
title: "The callback of a QUnit module is async"
stage: test
messages:
  - text: "QUnit.module() callback must not be async. For async module setup, use hooks. https://qunitjs.com/api/QUnit/module/#hooks"
    package: qunit
    versions: ">=3.0.0"
    note: "The test is named `TestLoader Failures: ${module}: could not be loaded`."
  - text: "Returning a promise from a module callback is not supported. Instead, use hooks for async behavior. This will become an error in QUnit 3.0."
    package: qunit
    versions: ">=2.16.0 <3.0.0"
    note: "A warning in the browser console."
fixes:
  - kind: change-code
    steps: |
      Remove `async`, and move what you wait for to a hook:

      ```diff
      -module("Unit | example", async function () {
      -  const data = await load();
      +module("Unit | example", function (hooks) {
      +  let data;
      +
      +  hooks.before(async function () {
      +    data = await load();
      +  });
      ```
reproductions:
  - title: "qunit 3"
    packages:
      qunit: "3.0.0"
      ember-qunit: "9.3.0"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@6.4.0 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev qunit@3.0.0 ember-qunit@9.3.0
    files:
      tests/unit/example-test.js: |
        import { module, test } from 'qunit';

        module('Unit | example', async function () {
          test('it works', function (assert) {
            assert.ok(true);
          });
        });
    run: "npx ember test"
    result: "The command does not exit after the tests. Stop it with Ctrl+C."
related:
  - qunit-hook-outside-module
links:
  - title: QUnit 3.0 upgrade guide
    url: https://qunitjs.com/upgrade-guide-3.x/
---

QUnit doesn't wait for the callback of a module. Tests that you add after an `await` end up in the wrong module, or don't run. Often the `async` is only there by habit, and removing it is enough.
