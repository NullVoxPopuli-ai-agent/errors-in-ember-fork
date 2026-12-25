---
title: "Testem finished with a non-zero exit code"
stage: test
messages:
  - text: "Testem finished with non-zero exit code. Tests failed."
    package: "ember-cli"
    versions: ">=2.11.0"
  - text: "No tests were run, please check whether any errors occurred in the page (ember test --server) and ensure that you have a test launcher (e.g. PhantomJS) enabled."
    package: "ember-cli"
    versions: ">=0.1.15 <2.11.0"
  - text: "No tests were ran, please ensure that you have a test launcher (e.g. PhantomJS) enabled."
    package: "ember-cli"
    versions: ">=0.0.47 <0.1.15"
fixes:
  - kind: change-config
    steps: |
      If the output has failed tests, fix those. If it has none:

      - "Browser failed to connect" or "exited unexpectedly" means that Chrome did not start. In a container, `testem.js` needs `--no-sandbox` and `--disable-dev-shm-usage`.
      - "No tests were run" means that the page failed before QUnit started. Run `ember test --server`, and look at the console of the browser.
  - kind: change-code
    when: "Tests are missing"
    steps: |
      Check that `tests/test-helper.js` calls `start()`, and that test files end in `-test`.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli=5.12.0
      npm install --legacy-peer-deps
    files:
      tests/unit/cart-test.js: |
        import { module, test } from 'qunit';

        module('Unit | cart', function () {
          test('total', function (assert) {
            assert.strictEqual(1, 2);
          });
        });
    run: npx ember test
---

Testem starts the browser and counts the results. ember-cli passes on that something went wrong, but not what.
