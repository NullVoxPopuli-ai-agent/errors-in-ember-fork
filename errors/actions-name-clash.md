---
title: "A getter, method, field or argument is named `actions`"
stage: runtime
messages:
  - text: "[BUG] Somehow the target doesn't have actions!"
    package: ember-source
    versions: ">=4.6.0"
    note: "In development builds only. A class has `@action` and a getter named `actions` that returned `undefined`. The console shows `Assertion Failed: ` before it. It is not a bug in Ember."
  - text: "Cannot set properties of undefined (setting '${method}')"
    package: ember-source
    versions: "<4.6.0"
    note: "The same case. `method` is the name of the method with `@action`. Reproduced with 3.28.12."
  - text: "Cannot set property actions of ${object} which has only a getter"
    package: ember-source
    note: "A parent class has a getter named `actions`, and a child class uses `@action`."
  - text: "this.actions is not a function"
    package: ember-source
    note: "A parent class has a method named `actions`, and a child class uses `@action`. The error only appears when something calls the method."
  - text: "Cannot read properties of undefined (reading '${property}')"
    package: ember-source
    note: "The getter reads something like `this.args.items`. The stack trace has `setupAction`, and the component was not created yet."
  - text: "`actions` must be provided at extend time, not at create time, when Ember.ActionHandler is used (i.e. views, controllers & routes)."
    package: ember-source
    note: "A classic component got an argument named `@actions`. An assertion, in development builds only."
  - text: "You passed in `${value}` as the value for `actions` but `actions` cannot be an Array"
    package: ember-source
    note: "`Component.extend({ actions: [...] })`. An assertion, in development builds only."
  - text: "An action named '${name}' was not found in ${target}"
    package: ember-source
    versions: "<6.0.0"
    note: 'From `(action "${name}")`. The class has its own `actions`, so the action is not in it. Reproduced up to 5.12.'
  - text: "${object} had no action handler for: ${name}"
    package: ember-source
    versions: "<6.0.0"
    note: 'From `{{action "${name}"}}` on a classic component with its own `actions`. Reproduced up to 5.12.'
fixes:
  - kind: change-code
    when: "The class has a getter, method or field named `actions`"
    steps: |
      Give it another name. Change every place that reads it, templates too.

      ```diff
       export default class Menu extends Component {
      -  get actions() {
      +  get menuActions() {
           return this.args.items;
         }

         @action
         save() {}
       }
      ```
  - kind: change-code
    when: "You pass `@actions` to a classic component"
    steps: |
      Give the argument another name, such as `@menuActions`. A Glimmer component can have an argument named `@actions`, because it stays in `this.args`.
  - kind: change-code
    when: "You can't rename it, because other code reads `actions`"
    steps: |
      Remove `@action` from every method of the class and of its child classes, and use arrow functions:

      ```js
      save = () => {
        // ...
      };
      ```
  - kind: change-code
    when: "A native class has `actions = { ... }`, and its parent has an `actions` hash"
    steps: |
      Use a method with `@action` for each action. The field replaces the hash of the parent, and does not merge with it as `.extend({ actions: { ... } })` does.
reproductions:
  - title: "[BUG] Somehow the target doesn't have actions!"
    packages:
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6
    files:
      tests/integration/menu-test.js: |
        import { module, test } from 'qunit';
        import { click, render } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';
        import { setupRenderingTest } from 'ember-qunit';
        import { setComponentTemplate } from '@ember/component';
        import Component from '@glimmer/component';
        import { action } from '@ember/object';

        module('menu', function (hooks) {
          setupRenderingTest(hooks);

          test('it works', async function (assert) {
            class Menu extends Component {
              get actions() {
                return undefined;
              }
            
              @action
              save() {}
            }
            this.Menu = setComponentTemplate(hbs`<button type="button" {{on "click" this.save}}>Save</button>`, Menu);
            await render(hbs`<this.Menu />`);
            await click('button');
            assert.ok(true);
          });
        });
    run: pnpm test
  - title: "Cannot set properties of undefined (setting 'save')"
    packages:
      ember-source: "3.28.12"
      ember-cli: "3.28.6"
    project: |
      pnpm dlx ember-cli@3.28.6 new my-app --skip-npm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@3.28.12 ember-cli@3.28.6
    files:
      tests/integration/menu-test.js: |
        import { module, test } from 'qunit';
        import { click, render } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';
        import { setupRenderingTest } from 'ember-qunit';
        import { setComponentTemplate } from '@ember/component';
        import Component from '@glimmer/component';
        import { action } from '@ember/object';

        module('menu', function (hooks) {
          setupRenderingTest(hooks);

          test('it works', async function (assert) {
            class Menu extends Component {
              get actions() {
                return undefined;
              }
            
              @action
              save() {}
            }
            this.Menu = setComponentTemplate(hbs`<button type="button" {{on "click" this.save}}>Save</button>`, Menu);
            await render(hbs`<this.Menu />`);
            await click('button');
            assert.ok(true);
          });
        });
    run: pnpm ember test
  - title: Cannot set property actions of
    packages:
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6
    files:
      tests/integration/menu-test.js: |
        import { module, test } from 'qunit';
        import { click, render } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';
        import { setupRenderingTest } from 'ember-qunit';
        import { setComponentTemplate } from '@ember/component';
        import Component from '@glimmer/component';
        import { action } from '@ember/object';

        module('menu', function (hooks) {
          setupRenderingTest(hooks);

          test('it works', async function (assert) {
            class Parent extends Component {
              get actions() {
                return [];
              }
            }
            
            class Menu extends Parent {
              @action
              save() {}
            }
            this.Menu = setComponentTemplate(hbs`<button type="button" {{on "click" this.save}}>Save</button>`, Menu);
            await render(hbs`<this.Menu />`);
            await click('button');
            assert.ok(true);
          });
        });
    run: pnpm test
  - title: this.actions is not a function
    packages:
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6
    files:
      tests/integration/menu-test.js: |
        import { module, test } from 'qunit';
        import { click, render } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';
        import { setupRenderingTest } from 'ember-qunit';
        import { setComponentTemplate } from '@ember/component';
        import Component from '@glimmer/component';
        import { action } from '@ember/object';

        module('menu', function (hooks) {
          setupRenderingTest(hooks);

          test('it works', async function (assert) {
            class Parent extends Component {
              actions() {}
            }
            
            class Menu extends Parent {
              @action
              save() {
                this.actions();
              }
            }
            this.Menu = setComponentTemplate(hbs`<button type="button" {{on "click" this.save}}>Save</button>`, Menu);
            await render(hbs`<this.Menu />`);
            await click('button');
            assert.ok(true);
          });
        });
    run: pnpm test
  - title: "Cannot read properties of undefined (reading 'items')"
    packages:
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6
    files:
      tests/integration/menu-test.js: |
        import { module, test } from 'qunit';
        import { click, render } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';
        import { setupRenderingTest } from 'ember-qunit';
        import { setComponentTemplate } from '@ember/component';
        import Component from '@glimmer/component';
        import { action } from '@ember/object';

        module('menu', function (hooks) {
          setupRenderingTest(hooks);

          test('it works', async function (assert) {
            class Menu extends Component {
              get actions() {
                return this.args.items;
              }
            
              @action
              save() {}
            }
            this.Menu = setComponentTemplate(hbs`<button type="button" {{on "click" this.save}}>Save</button>`, Menu);
            await render(hbs`<this.Menu />`);
            await click('button');
            assert.ok(true);
          });
        });
    run: pnpm test
  - title: "`actions` must be provided at extend time"
    packages:
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6
    files:
      app/templates/application.gjs: |
        import Component from '@ember/component';

        class Menu extends Component {}

        const list = [1, 2];

        <template><Menu @actions={{list}} /></template>
    run: pnpm start
    result: "Open `http://localhost:4200`, and look at the browser console."
  - title: "as the value for `actions` but `actions` cannot be an Array"
    packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      pnpm dlx ember-cli@5.12.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@5.12.0 ember-cli@5.12.0
    files:
      app/components/menu.js: |
        import Component from '@ember/component';

        export default Component.extend({ actions: [1] });
      app/components/menu.hbs: |
        <button type="button">Save</button>
      app/templates/application.hbs: |
        <Menu />
    run: pnpm start
    result: "Open `http://localhost:4200`, and look at the browser console."
  - title: "An action named 'save' was not found in"
    packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      pnpm dlx ember-cli@5.12.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@5.12.0 ember-cli@5.12.0
    files:
      app/components/menu.js: |
        import Component from '@glimmer/component';
        import { action } from '@ember/object';

        export default class Menu extends Component {
          get actions() {
            return [1];
          }

          @action
          save() {}
        }
      app/components/menu.hbs: |
        <button type="button" onclick={{action "save"}}>Save</button>
      app/templates/application.hbs: |
        <Menu />
    run: pnpm start
    result: "Open `http://localhost:4200`, and look at the browser console."
  - title: "had no action handler for: save"
    packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      pnpm dlx ember-cli@5.12.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@5.12.0 ember-cli@5.12.0
    files:
      tests/integration/menu-test.js: |
        import { module, test } from 'qunit';
        import { click, render } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';
        import { setupRenderingTest } from 'ember-qunit';
        import { setComponentTemplate } from '@ember/component';
        import Component from '@ember/component';
        import { action } from '@ember/object';

        module('menu', function (hooks) {
          setupRenderingTest(hooks);

          test('it works', async function (assert) {
            class Menu extends Component {
              get actions() {
                return [1];
              }
            
              @action
              save() {}
            }
            this.Menu = setComponentTemplate(hbs`<button type="button" {{action "save"}}>Save</button>`, Menu);
            await render(hbs`<this.Menu />`);
            await click('button');
            assert.ok(true);
          });
        });
    run: pnpm ember test
related:
  - emberobject-create-misuse
  - action-did-not-exist
  - action-decorator-misuse
  - template-action-removed
---

Ember keeps the actions of a class in a property named `actions`, on every class. `@action` still does this in ember-source 7.5: it reads `actions` from the prototype while the class is being defined, and adds the method to what it finds. This happens in Glimmer components as well.

Some clashes give no error:

- A getter that returns a shared object gets the methods added to that object. `Object.keys(this.actions)` then lists `save` too, for every user of the object.
- A method named `actions` gets the methods as properties, and keeps working.
- With `.extend()`, a method named `actions` in a child class is dropped when the parent has an `actions` hash.
- A route whose `actions` is an array or a getter ignores `send("save")`.
