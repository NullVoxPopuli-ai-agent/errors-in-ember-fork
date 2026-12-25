---
title: "`this.render` was removed from tests"
stage: test
messages:
  - text: "this.render is not a function"
    package: "@ember/test-helpers"
    versions: ">=3.0.0"
  - text: "this.clearRender is not a function"
    package: "@ember/test-helpers"
    versions: ">=3.0.0"
  - text: "Using this.render has been deprecated, consider using `render` imported from `@ember/test-helpers`."
    package: "@ember/test-helpers"
    versions: ">=2.0.0 <3.0.0"
    note: "A deprecation warning."
  - text: "Using this.clearRender has been deprecated, consider using `clearRender` imported from `@ember/test-helpers`."
    package: "@ember/test-helpers"
    versions: ">=2.0.0 <3.0.0"
    note: "A deprecation warning."
fixes:
  - kind: change-code
    steps: |
      Import the functions:

      ```diff
      +import { clearRender, render } from "@ember/test-helpers";

      -await this.render(hbs`<MyButton />`);
      -await this.clearRender();
      +await render(hbs`<MyButton />`);
      +await clearRender();
      ```

      `render` is async. Add the `await` if the old test had none.
reproductions:
  - packages:
      "@ember/test-helpers": "3.3.1"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@5.4.0 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev @ember/test-helpers@3.3.1
    files:
      tests/integration/example-test.js: |
        import { module, test } from 'qunit';
        import { setupRenderingTest } from 'ember-qunit';
        import { render } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';

        module('Integration | example', function (hooks) {
          setupRenderingTest(hooks);

          test('render', async function (assert) {
            await this.render(hbs`<p>hi</p>`);
            assert.ok(true);
          });

          test('clearRender', async function (assert) {
            await render(hbs`<p>hi</p>`);
            await this.clearRender();
            assert.ok(true);
          });
        });
    run: "npx ember test"
related:
  - ember-qunit-legacy-apis-removed
  - test-helper-without-setup
---

`this.render` comes from the time of `moduleForComponent`. It also worked with `setupRenderingTest`, until version 3 of `@ember/test-helpers`.
