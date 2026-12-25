---
title: "`@ember/owner` does not exist in ember-source older than 4.10"
stage: boot
messages:
  - text: "Could not find module `@ember/owner` imported from `${module}`"
    package: "loader.js"
    note: "Classic builds with ember-cli. The app stops at boot."
  - text: "webpack returned errors to ember-auto-import"
    package: "ember-auto-import"
    versions: ">=2.0.0"
    note: "The webpack output above this line names `@ember/owner`."
  - text: "Could not find module `@ember/owner` imported from `@glimmer/component`"
    package: "loader.js"
    note: "With `@glimmer/component` 2, when the app renders its first component. Reproduced with ember-source 4.6.0 to 4.9.3."
fixes:
  - kind: pin-dependency
    when: "The message names `@glimmer/component`"
    package: "@glimmer/component"
    version: "^1.1.2"
  - kind: install-polyfill
    when: "You can't upgrade ember-source yet"
    package: "babel-plugin-ember-polyfill-get-and-set-owner-from-ember-owner"
    url: "https://github.com/NullVoxPopuli/ember-polyfill-get-and-set-owner-from-ember-owner"
    steps: |
      This Babel plugin rewrites `getOwner` and `setOwner` imports from `@ember/owner` to `@ember/application`. The import is usually in a v2 addon, so add the plugin in both places: the app's `babel.plugins`, and a `babel-loader` rule in `autoImport.webpack` that compiles the addon. The README has the full `ember-cli-build.js`.

      Remove the plugin once you are on ember-source 4.12 or newer.
  - kind: upgrade-addon
    when: "You can upgrade"
    package: "ember-source"
    version: ">=4.12.0"
    steps: |
      `@ember/owner` is part of ember-source from 4.10 on. Go to 4.12, which is the LTS release.
  - kind: change-code
    when: "The import is in your own code"
    steps: |
      Import from the module that every version has.

      ```diff
      -import { getOwner } from "@ember/owner";
      +import { getOwner } from "@ember/application";
      ```
affects:
  - packages:
      "ember-source": "<4.10.0"
conflicts:
  - packages:
      "@glimmer/component": ">=2.0.0"
      ember-source: "<4.10.0"
reproductions:
  - title: "`@glimmer/component` 2"
    packages:
      "@glimmer/component": "2.2.1"
      ember-source: "4.7.1"
      ember-cli: "6.4.0"
      node: "24.12.0"
    project: |
      npx --yes ember-cli@6.4.0 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm pkg delete devDependencies.ember-data devDependencies.ember-fetch devDependencies.ember-welcome-page
      npm pkg set devDependencies.ember-source=4.7.1 devDependencies.@glimmer/component=2.2.1
      echo '{{outlet}}' > app/templates/application.hbs
      npm install --legacy-peer-deps
    files:
      app/components/counter-box.js: |
        import Component from '@glimmer/component';

        export default class CounterBox extends Component {
          count = 1;
        }
      app/components/counter-box.hbs: |
        <p>{{this.count}}</p>
      tests/integration/counter-box-test.js: |
        import { render } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';
        import { module, test } from 'qunit';
        import { setupRenderingTest } from 'my-app/tests/helpers';

        module('Integration | counter-box', function (hooks) {
          setupRenderingTest(hooks);

          test('it renders', async function (assert) {
            await render(hbs`<CounterBox />`);

            assert.dom().exists();
          });
        });
    run: |
      npx ember test
  - title: "An import in the app"
    packages:
      ember-source: "3.28.12"
      loader.js: "4.7.0"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12 devDependencies.loader.js=4.7.0
      npm install --legacy-peer-deps
    files:
      app/instance-initializers/run.js: |
        import { getOwner } from '@ember/owner';

        export function initialize() {
          return getOwner({});
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

`getOwner` and `setOwner` used to be exported only from `@ember/application`. ember-source 4.10 added `@ember/owner`, and newer releases of addons import from there. An older ember-source has no module with that name.
