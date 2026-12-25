---
title: "A test helper refuses to use a control that a user can't use"
stage: test
messages:
  - text: "Can not `click` disabled ${element}"
    package: "@ember/test-helpers"
    versions: ">=2.0.0"
    note: "`doubleClick` and `tap` have the same message with their own name."
  - text: "Can not `triggerEvent` on disabled ${element}"
    package: "@ember/test-helpers"
    versions: ">=2.0.0"
    note: "The same with `triggerKeyEvent`."
  - text: "Can not `fillIn` disabled '${target}'."
    package: "@ember/test-helpers"
    versions: ">=2.0.0"
    note: "The same with `typeIn`."
  - text: "Can not `fillIn` readonly '${target}'."
    package: "@ember/test-helpers"
    versions: ">=2.0.0"
    note: "The same with `typeIn`."
  - text: "Can not `fillIn` with text: '${text}' that exceeds maxlength: '${maxlength}'."
    package: "@ember/test-helpers"
    versions: ">=2.0.0"
    note: "The same with `typeIn`."
fixes:
  - kind: change-code
    when: The control should be disabled at this point
    steps: |
      Check the state of the control, and don't use it:

      ```diff
      -await click("button");
      -assert.verifySteps([]);
      +assert.dom("button").isDisabled();
      ```
  - kind: change-code
    when: The control should be enabled by now
    steps: |
      Do what enables it first, such as filling in the rest of the form, or wait for it:

      ```js
      await waitFor("button:not([disabled])");
      await click("button");
      ```
  - kind: change-code
    when: The text is longer than `maxlength`
    steps: |
      Use a shorter text in the test. A user can't type a longer one.
reproductions:
  - packages:
      "@ember/test-helpers": "2.9.6"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev @ember/test-helpers@2.9.6
    files:
      tests/integration/example-test.js: |
        import { module, test } from 'qunit';
        import { setupRenderingTest } from 'ember-qunit';
        import { click, fillIn, render, triggerEvent } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';

        module('Integration | example', function (hooks) {
          setupRenderingTest(hooks);

          test('click', async function (assert) {
            await render(hbs`<button type="button" disabled>Save</button>`);
            await click('button');
            assert.ok(true);
          });

          test('triggerEvent', async function (assert) {
            await render(hbs`<button type="button" disabled>Save</button>`);
            await triggerEvent('button', 'mouseenter');
            assert.ok(true);
          });

          test('fillIn disabled', async function (assert) {
            await render(hbs`<input disabled>`);
            await fillIn('input', 'x');
            assert.ok(true);
          });

          test('fillIn readonly', async function (assert) {
            await render(hbs`<input readonly>`);
            await fillIn('input', 'x');
            assert.ok(true);
          });

          test('fillIn maxlength', async function (assert) {
            await render(hbs`<input maxlength="2">`);
            await fillIn('input', 'xyz');
            assert.ok(true);
          });
        });
    run: "npx ember test"
related:
  - ember-qunit-unmet-peer-dependencies
---

Version 1 of `@ember/test-helpers` did nothing, or changed the value anyway, so these tests passed. Version 2 fails the test, because a user can't do what the test does. ember-qunit 5 needs version 2, so the errors often show up in that upgrade.
