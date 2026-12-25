---
title: "`ember-export-application-global` stops the app on Ember 5"
stage: boot
messages:
  - text: "Cannot read properties of undefined (reading 'classify')"
    package: ember-export-application-global
    versions: "<=2.0.1"
    note: 'With ember-source 5.0.0 or newer. In tests, it is `Promise rejected before "it renders"`, for every test that starts the app.'
fixes:
  - kind: change-config
    when: Nothing uses the global variable of your app
    steps: |
      Remove the addon.

      ```sh
      npm uninstall ember-export-application-global
      ```
  - kind: change-config
    when: You need the global variable
    steps: |
      Give it a name in `config/environment.js`. The addon then doesn't have to make one.

      ```js
      const ENV = {
        modulePrefix: 'my-app',
        exportApplicationGlobal: 'MyApp',
      };
      ```
conflicts:
  - packages:
      ember-export-application-global: "<=2.0.1"
      ember-source: ">=5.0.0"
    note: "Setting `exportApplicationGlobal` to a name or to `false` also solves it."
reproductions:
  - packages:
      ember-export-application-global: "2.0.1"
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      npx --yes ember-cli@5.12.0 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev ember-export-application-global@2.0.1
    files:
      tests/integration/example-test.js: |
        import { render } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';
        import { module, test } from 'qunit';
        import { setupRenderingTest } from 'my-app/tests/helpers';

        module('Integration | example', function (hooks) {
          setupRenderingTest(hooks);

          test('it renders', async function (assert) {
            await render(hbs`<p>Hello</p>`);

            assert.dom('p').hasText('Hello');
          });
        });
    run: |
      npx ember test
related:
  - ember-string-module-missing
---

The addon puts your app on `window`, for example as `MyApp`. It makes that name with `Ember.String.classify`, and Ember 5 removed `Ember.String`.

New apps had this addon up to ember-cli 4.4, so an app from before that still has it. Its newest version, 2.0.1, has the same code.
