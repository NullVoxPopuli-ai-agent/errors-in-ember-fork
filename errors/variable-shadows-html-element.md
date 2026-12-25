---
title: "A variable or block param has the same name as an HTML element"
stage: runtime
messages:
  - text: "Attempted to use a value as a component, but it was not an object or function. Component definitions must be objects or functions with an associated component manager. The value was: ${value}"
    package: ember-source
    note: "`let div = 1` in a `.gjs` or `.gts` file, and `<div>` in its template. Reproduced with 5.12, 6.12 and 7.5."
  - text: "Attempted to load a component, but there wasn't a component manager associated with the definition. The definition was: ${definition}"
    package: ember-source
    note: "The variable is an object, a DOM element, a function or a class. Reproduced with 5.12, 6.12 and 7.5."
  - text: |-
      Expected a component definition, but received ${value}. You may have accidentally done <${path}>, where "${path}" was a string instead of a curried component definition. You must either use the component definition directly, or use the {{component}} helper to create a curried component definition when invoking dynamically.
    package: ember-source
    note: "A block param, such as `{{#each @items as |option|}}` with `<option>` inside. Also in `.hbs` files. Reproduced with 3.28, 4.12, 5.12, 6.12 and 7.5."
  - text: "Expected a dynamic component definition, but received an object or function that did not have a component manager associated with it. The dynamic invocation was `<${path}>` or `{{${path}}}`, and the incorrect definition is the value at the path `${path}`, which was: ${value}"
    package: ember-source
    note: "A block param that is an object. Reproduced with 3.28, 4.12 and 5.12."
  - text: "Cannot convert object to primitive value"
    package: ember-source
    note: "A block param from `(hash)`, on 6.12 and 7.5. Ember fails while it writes the message above."
  - text: "unreachable"
    package: ember-source
    source: https://github.com/emberjs/ember.js/issues/16826
    note: "A block param. Reported from 3.3 to 3.18, as `Uncaught Error: unreachable`."
fixes:
  - kind: change-code
    when: "It is a variable or an import"
    steps: |
      Give it a name that is not an HTML element:

      ```diff
      -let div = 1;
      +let divCount = 1;

       <template>
         <div>{{divCount}}</div>
       </template>
      ```
  - kind: change-code
    when: "It is a block param"
    steps: |
      ```diff
      -{{#each @items as |option|}}
      -  <option>{{option}}</option>
      +{{#each @items as |item|}}
      +  <option>{{item}}</option>
       {{/each}}
      ```
reproductions:
  - title: Attempted to use a value as a component, but it was not an object or function
    packages:
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6
    files:
      tests/integration/shadow-test.gjs: |
        import { module, test } from 'qunit';
        import { render } from '@ember/test-helpers';
        import { setupRenderingTest } from 'ember-qunit';

        let div = 1;

        module('shadow', function (hooks) {
          setupRenderingTest(hooks);

          test('it renders', async function (assert) {
            await render(<template><div>Hello</div></template>);
            assert.ok(true);
          });
        });
    run: pnpm test
  - title: "Attempted to load a component, but there wasn't a component manager associated with the definition"
    packages:
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6
    files:
      tests/integration/shadow-test.gjs: |
        import { module, test } from 'qunit';
        import { render } from '@ember/test-helpers';
        import { setupRenderingTest } from 'ember-qunit';

        const div = {};

        module('shadow', function (hooks) {
          setupRenderingTest(hooks);

          test('it renders', async function (assert) {
            await render(<template><div>Hello</div></template>);
            assert.ok(true);
          });
        });
    run: pnpm test
  - title: Expected a component definition, but received a.
    packages:
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6
    files:
      tests/integration/shadow-test.gjs: |
        import { module, test } from 'qunit';
        import { render } from '@ember/test-helpers';
        import { setupRenderingTest } from 'ember-qunit';

        const items = ['a', 'b'];

        module('shadow', function (hooks) {
          setupRenderingTest(hooks);

          test('it renders', async function (assert) {
            await render(<template>
              <select>
                {{#each items as |option|}}
                  <option>{{option}}</option>
                {{/each}}
              </select>
            </template>);
            assert.ok(true);
          });
        });
    run: pnpm test
  - title: Cannot convert object to primitive value
    packages:
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6
    files:
      tests/integration/shadow-test.gjs: |
        import { module, test } from 'qunit';
        import { render } from '@ember/test-helpers';
        import { setupRenderingTest } from 'ember-qunit';
        import { hash } from '@ember/helper';

        module('shadow', function (hooks) {
          setupRenderingTest(hooks);

          test('it renders', async function (assert) {
            await render(<template>
              {{#let (hash name="a") as |label|}}
                <label>{{label.name}}</label>
              {{/let}}
            </template>);
            assert.ok(true);
          });
        });
    run: pnpm test
  - title: Expected a dynamic component definition, but received an object or function
    packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      pnpm dlx ember-cli@5.12.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@5.12.0 ember-cli@5.12.0
    files:
      tests/integration/shadow-test.js: |
        import { module, test } from 'qunit';
        import { render } from '@ember/test-helpers';
        import { setupRenderingTest } from 'ember-qunit';
        import { hbs } from 'ember-cli-htmlbars';

        module('shadow', function (hooks) {
          setupRenderingTest(hooks);

          test('it renders', async function (assert) {
            await render(hbs`
              {{#let (hash name="a") as |label|}}
                <label>{{label.name}}</label>
              {{/let}}
            `);
            assert.ok(true);
          });
        });
    run: pnpm ember test
related:
  - component-manager-not-found
---

A tag in a template is a component when a variable with that name is in scope, even when the name is also an HTML element. So after `let div = 1`, `<div>` means "render the component `1`".

The message does not name the element. Look for a tag in the template that is also the name of a variable, an import or a block param. Names that often clash are `option`, `label`, `form`, `input`, `button`, `table`, `section`, `address`, `time`, `code` and `a`.

`ember-template-lint` reports the block param case, with its `no-shadowed-elements` rule. For a variable, `eslint-plugin-ember` reports `let` (`ember/template-no-let-reference`), but not because of the name, so `const div` passes both linters.
