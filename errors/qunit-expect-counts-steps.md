---
title: "`assert.expect` has the wrong number of assertions"
stage: test
messages:
  - text: |-
      Expected ${expected} assertions, but ${actual} were run.
      It looks like you are upgrading from QUnit 2. Steps no longer count as separate assertions.
    package: qunit
    versions: ">=3.0.0"
  - text: "Expected ${expected} assertions, but ${actual} were run"
    package: qunit
fixes:
  - kind: change-code
    when: The message mentions QUnit 2
    steps: |
      Leave the calls to `assert.step()` out of the number. `assert.verifySteps()` still counts as one.

      ```diff
      -assert.expect(3);
      +assert.expect(1);
       assert.step("one");
       assert.step("two");
       assert.verifySteps(["one", "two"]);
      ```

      With `verifySteps`, you often don't need `assert.expect` at all.
  - kind: change-code
    when: The number is not about steps
    steps: |
      An assertion in a callback did not run, or ran twice. Check that the test waits for the callback.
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

        module('Unit | example', function () {
          test('steps', function (assert) {
            assert.expect(3);
            assert.step('one');
            assert.step('two');
            assert.verifySteps(['one', 'two']);
          });
        });
    run: "npx ember test"
related:
  - qunit-no-assertions
links:
  - title: "`assert.expect`"
    url: https://qunitjs.com/api/assert/expect/
---

In QUnit 2, each `assert.step()` counted as an assertion. QUnit 3 counts only the `assert.verifySteps()` after them.
