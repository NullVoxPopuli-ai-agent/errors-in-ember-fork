---
title: "A QUnit hook is added in the wrong module"
stage: test
messages:
  - text: 'Cannot add ${hook} hook outside the containing module. Called on "${module}", instead of expected "${current}". https://qunitjs.com/api/QUnit/module/#E0002'
    package: qunit
    versions: ">=3.0.0"
  - text: "The `${hook}` hook was called inside the wrong module (`${current}`). Instead, use hooks provided by the callback to the containing module (`${module}`). This will become an error in QUnit 3.0."
    package: qunit
    versions: ">=2.15.0 <3.0.0"
    note: "A warning in the browser console."
fixes:
  - kind: change-code
    steps: |
      Give the inner module its own `hooks`:

      ```diff
       module("outer", function (hooks) {
      -  module("inner", function () {
      +  module("inner", function (hooks) {
           hooks.beforeEach(function () {});
         });
       });
      ```

      The same goes for `setupTest(hooks)` and other setup functions. If the hook is for all tests of the outer module, move it out of the inner one.
reproductions:
  - packages:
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

        module('Unit | outer', function (hooks) {
          module('inner', function () {
            hooks.beforeEach(function () {});

            test('it works', function (assert) {
              assert.ok(true);
            });
          });
        });
    run: "npx ember test"
    result: "The command does not exit after the tests. Stop it with Ctrl+C."
related:
  - qunit-module-callback-async
links:
  - title: Error E0002
    url: https://qunitjs.com/api/QUnit/module/#E0002
---

Without its own `hooks` argument, the inner callback uses the one of the outer module. The hook then runs for more tests than it looks like.
