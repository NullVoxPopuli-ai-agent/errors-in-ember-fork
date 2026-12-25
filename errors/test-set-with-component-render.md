---
title: "`this.set` in a test that renders a component"
stage: test
messages:
  - text: "You cannot call `this.set` or `this.setProperties` when passing a component to `render`, but they were called for the following properties:"
    package: "@ember/test-helpers"
    versions: ">=2.8.0 <5.0.0"
    note: "An assertion. The names of the properties come after it."
  - text: "You cannot call `this.set` when passing a component to `render()` (the rendered component does not have access to the test context)."
    package: "@ember/test-helpers"
    versions: ">=2.8.0 <5.0.0"
    note: "An assertion."
  - text: "You cannot call `this.setProperties` when passing a component to `render()` (the rendered component does not have access to the test context)"
    package: "@ember/test-helpers"
    versions: ">=2.8.0 <5.0.0"
    note: "An assertion."
fixes:
  - kind: change-code
    steps: |
      Keep the values in the test file, not on `this`. In a `.gjs` or `.gts` test, the template can read them:

      ```gjs
      import { tracked } from "@glimmer/tracking";
      import { render, settled } from "@ember/test-helpers";

      class State {
        @tracked name = "Zoey";
      }

      test("it greets", async function (assert) {
        const state = new State();

        await render(<template><Hello @name={{state.name}} /></template>);

        state.name = "Tomster";
        await settled();
      });
      ```
  - kind: upgrade-addon
    when: You want to keep `this.set`
    package: "@ember/test-helpers"
    version: "^5.0.0"
    steps: |
      Version 5 no longer checks this. A component still can't see `this` of the test, so only do this when something else reads the value.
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
        import { setComponentTemplate } from '@ember/component';
        import templateOnly from '@ember/component/template-only';

        const Hello = setComponentTemplate(hbs`<p>hi</p>`, templateOnly());

        module('Integration | example', function (hooks) {
          setupRenderingTest(hooks);

          test('set, then render', async function (assert) {
            this.set('name', 'Zoey');
            await render(Hello);
            assert.ok(true);
          });

          test('render, then set', async function (assert) {
            await render(Hello);
            this.set('name', 'Zoey');
            assert.ok(true);
          });

          test('render, then setProperties', async function (assert) {
            await render(Hello);
            this.setProperties({ name: 'Zoey' });
            assert.ok(true);
          });
        });
    run: "npx ember test"
related:
  - this-render-removed-from-tests
---

With a template from `hbs`, `{{this.name}}` reads from the test. A component has its own `this`, so a value that you set on the test never reaches it.
