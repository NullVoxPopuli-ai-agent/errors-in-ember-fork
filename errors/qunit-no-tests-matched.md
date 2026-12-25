---
title: "No test matches the filter, and `ember test` may still pass"
stage: test
messages:
  - text: 'No tests matched the filter "${filter}".'
    package: qunit
  - text: 'No tests matched the module "${module}".'
    package: qunit
  - text: 'No tests matched the moduleId "${id}".'
    package: qunit
  - text: 'No tests matched the testId "${id}".'
    package: qunit
fixes:
  - kind: change-config
    steps: |
      Check the spelling of `--filter` and `--module`. `--filter` looks in the names of the module and the test together, such as `Integration | my-button: it renders`. `--module` needs the whole name of a module.
  - kind: change-config
    when: You have qunit 3
    steps: |
      Set `fail_on_zero_tests` in `testem.js` (`testem.cjs` in some apps). It is off by default, so `ember test` passes when no test ran, and prints `# tests 0`.

      ```js
      module.exports = {
        fail_on_zero_tests: true,
        // keep the other options
      };
      ```

      `ember test` then fails with `No tests found.`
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
          test('it works', function (assert) {
            assert.ok(true);
          });
        });
    run: "npx ember test --filter typo"
    result: "The command succeeds with `# tests 0`. To see the error, run `npx ember serve` and open `http://localhost:4200/tests?filter=typo`."
  - title: "qunit 2"
    packages:
      ember-qunit: "9.3.0"
      qunit: "2.26.0"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@6.4.0 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev qunit@2.26.0 ember-qunit@9.3.0
    files:
      tests/unit/example-test.js: |
        import { module, test } from 'qunit';

        module('Unit | example', function () {
          test('it works', function (assert) {
            assert.ok(true);
          });
        });
    run: "npx ember test --filter typo"
related:
  - ember-qunit-no-tests-were-run
---

In QUnit 2, this error counts as a failed test. In QUnit 3, it is an error outside of any test. testem only fails a run without tests when `fail_on_zero_tests` is on, so by default `ember test` prints `# ok` and ends with exit code 0. The error is then only on the test page in the browser.
