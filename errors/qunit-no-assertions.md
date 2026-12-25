---
title: "A test has no assertions"
stage: test
messages:
  - text: "Expected at least one assertion, but none were run - call expect(0) to accept zero assertions."
    package: qunit
fixes:
  - kind: change-code
    when: An assertion should have run
    steps: |
      It is often in a callback that the test doesn't wait for. Add the missing `await`, or use `assert.async()`.
  - kind: change-code
    when: The test only checks that nothing throws
    steps: |
      Say so:

      ```js
      assert.expect(0);
      ```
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
          test('nothing', function () {});
        });
    run: "npx ember test"
related:
  - qunit-expect-counts-steps
---

QUnit fails a test that checks nothing, because such a test passes no matter what the code does.
