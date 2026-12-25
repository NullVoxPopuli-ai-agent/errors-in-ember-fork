---
title: "A test helper runs without its setup function"
stage: test
messages:
  - text: "Cannot call `render` without having first called `setupRenderingContext`."
    package: "@ember/test-helpers"
    note: "The same with `clearRender`."
  - text: "Cannot call `visit` without having first called `setupApplicationContext`."
    package: "@ember/test-helpers"
    note: "The same with `currentURL` and `currentRouteName`."
  - text: "Must setup rendering context before attempting to interact with elements."
    package: "@ember/test-helpers"
    note: "From `click`, `fillIn`, `find` and the other helpers that use an element."
  - text: "Cannot call `pauseTest` without having first called `setupTest` or `setupRenderingTest`."
    package: "@ember/test-helpers"
    note: "The same with `resumeTest`."
fixes:
  - kind: change-code
    steps: |
      Call the setup function in the module of the test:

      ```js
      import { module, test } from "qunit";
      import { setupRenderingTest } from "ember-qunit";

      module("Integration | my-button", function (hooks) {
        setupRenderingTest(hooks);
      });
      ```

      Use `setupApplicationTest` for `visit`, `currentURL` and `currentRouteName`. Use `setupRenderingTest` for `render`.
  - kind: change-code
    when: The setup function is there
    steps: |
      Check that nothing runs after the test is over. A helper without `await` can still be busy when the next test starts.
reproductions:
  - packages:
      "@ember/test-helpers": "5.8.1"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@6.4.0 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev @ember/test-helpers@5.8.1
    files:
      tests/unit/example-test.js: |
        import { module, test } from 'qunit';
        import { setupTest } from 'ember-qunit';
        import { click, render, visit } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';

        module('Unit | example', function (hooks) {
          setupTest(hooks);

          test('render', async function (assert) {
            await render(hbs`<p>hi</p>`);
            assert.ok(true);
          });
        });

        module('Unit | no setup', function () {
          test('visit', async function (assert) {
            await visit('/');
            assert.ok(true);
          });

          test('click', async function (assert) {
            await click('button');
            assert.ok(true);
          });
        });
    run: "npx ember test"
related:
  - test-helper-needs-set-application
---

The message has the names of the functions that `ember-qunit` calls for you. `setupRenderingContext` is `setupRenderingTest` in your test, and `setupApplicationContext` is `setupApplicationTest`.
