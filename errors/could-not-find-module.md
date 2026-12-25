---
title: "Could not find module `x` imported from `y`"
stage: boot
messages:
  - text: "Could not find module `${name}` imported from `${origin}`"
    package: "loader.js"
    versions: ">=3.1.0"
  - text: "Could not find module ${name}"
    package: "loader.js"
    versions: ">=3.1.0 <3.4.0"
fixes:
  - kind: change-config
    when: "The importing module is in an addon"
    steps: |
      The addon imports something that this version of Ember or of another addon no longer has. Search this site for the name of the missing module, because Ember's own modules have their own entries.
  - kind: change-config
    when: "The missing module is an npm package"
    steps: |
      Add `ember-auto-import` to the package that has the import, or add the package to `dependencies`. In a classic build, only addons and packages that go through `ember-auto-import` exist in the browser.
  - kind: change-code
    when: "The missing module is in your app"
    steps: |
      Check the path. It starts with the name of the app, without the `app` folder: `my-app/utils/format`.
  - kind: change-config
    when: "The missing module is a `.ts` file in your app"
    steps: |
      `ember-cli-babel` skips TypeScript files until you turn them on, and the build prints no warning. In `ember-cli-build.js`:

      ```js
      let app = new EmberApp(defaults, {
        "ember-cli-babel": { enableTypeScriptTransform: true },
      });
      ```

      `ember-cli-babel` 7.24 and newer have this option. With an older version, install `ember-cli-typescript`.
  - kind: change-code
    when: "The missing module is `ember-cli-htmlbars`"
    steps: |
      `hbs` is a named export. The build removes the import only when it is written this way.

      ```diff
      -import hbs from "ember-cli-htmlbars";
      +import { hbs } from "ember-cli-htmlbars";
      ```
reproductions:
  - title: "A TypeScript file, without `enableTypeScriptTransform`"
    packages:
      ember-cli-babel: "8.3.2"
      ember-source: "5.4.1"
    project: |
      npx --yes ember-cli@5.4.2 new my-app --lang en --skip-git --no-welcome
      cd my-app
      npm install --save-dev ember-source@5.4.1 ember-cli-babel@8.3.2
    files:
      app/utils/num.ts: |
        export function add(a: number, b: number): number {
          return a + b;
        }
      app/helpers/three.js: |
        import { add } from 'my-app/utils/num';

        export default function three() {
          return add(1, 2);
        }
      tests/integration/index-test.js: |
        import { module, test } from 'qunit';
        import { render, waitFor } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';
        import { setupRenderingTest } from 'my-app/tests/helpers';

        module('Integration | index', function (hooks) {
          setupRenderingTest(hooks);

          test('it renders', async function (assert) {
            await render(hbs`<b>{{three}}</b>`);
            await waitFor('b');
            assert.dom('b').hasText('3');
          });
        });
    run: npx ember test
related:
  - attempted-to-resolve-nothing-was-found
---

This comes from `loader.js`, which connects the modules of a classic build in the browser. With Vite, the build itself reports a missing module.
