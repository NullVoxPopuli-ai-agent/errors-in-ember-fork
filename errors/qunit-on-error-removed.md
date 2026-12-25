---
title: "`QUnit.onError` and `QUnit.load` were removed"
stage: test
messages:
  - text: "QUnit.onError is not a function"
    package: qunit
    versions: ">=3.0.0"
    note: "In a classic build, the name is `_qunit.default.onError`. The same happens with `QUnit.onUnhandledRejection`."
  - text: "_qunit.default.onError is not a function"
    package: qunit
    versions: ">=3.0.0"
  - text: "_qunit.default.load is not a function"
    package: qunit
    versions: ">=3.0.0"
  - text: "QUnit.load is deprecated and will be removed in QUnit 3.0. https://qunitjs.com/api/QUnit/load/"
    package: qunit
    versions: "<3.0.0"
    note: "A warning in the browser console."
fixes:
  - kind: change-code
    when: "You use `QUnit.onError` or `QUnit.onUnhandledRejection`"
    steps: |
      Use `QUnit.onUncaughtException(error)`. It takes the error itself.
  - kind: change-code
    when: "You use `QUnit.load`"
    steps: |
      Remove the call. `start()` from `ember-qunit` is enough.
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
        import QUnit, { module, test } from 'qunit';

        module('Unit | example', function () {
          test('onError', function (assert) {
            QUnit.onError({ message: 'Oops' });
            assert.ok(true);
          });

          test('load', function (assert) {
            QUnit.load();
            assert.ok(true);
          });
        });
    run: "npx ember test"
links:
  - title: QUnit 3.0 upgrade guide
    url: https://qunitjs.com/upgrade-guide-3.x/
---

QUnit 2 had these functions, but they were deprecated. QUnit 3 removed them.
