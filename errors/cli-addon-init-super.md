---
title: "An addon's `init` or `included` hook breaks its build"
stage: build
messages:
  - text: "Addon `${name}` is missing `addon.project`. This may be the result of an addon forgetting to invoke `super` in its init hook."
    package: "ember-cli"
    versions: ">=5.0.0"
  - text: "Ember CLI addons manage their own module transpilation during the `treeForAddon` processing. `${name}` (found at `${root}`) has removed `this.options` which conflicts with the addons ability to transpile its `addon/` files properly."
    package: "ember-cli"
    versions: ">=5.0.0"
  - text: "Ember CLI addons manage their own module transpilation during the `treeForAddon` processing. `${name}` (found at `${root}`) has overridden the `this.options.babel` options which conflicts with the addons ability to transpile its `addon/` files properly."
    package: "ember-cli"
    versions: ">=5.0.0"
  - text: "Ember CLI addons manage their own module transpilation during the `treeForAddon` processing. `${name}` (found at `${root}`) has overridden the `this.options['ember-cli-babel']` options which conflicts with the addons ability to transpile its `addon/` files properly."
    package: "ember-cli"
    versions: ">=5.0.0"
fixes:
  - kind: change-code
    steps: |
      Call the parent hook, and add to `this.options` instead of replacing it.

      ```js
      init(...args) {
        this._super.init?.apply(this, args);
        this.options = this.options ?? {};
        this.options.babel = { ...this.options.babel, plugins: [] };
      }
      ```

      If the addon is from npm, upgrade it.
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
      lib/my-addon/package.json: |
        {
          "name": "my-addon",
          "keywords": ["ember-addon"],
          "dependencies": {
            "ember-cli-babel": "*"
          }
        }
      lib/my-addon/index.js: |
        'use strict';

        module.exports = {
          name: 'my-addon',

          init() {
            this._super.init.apply(this, arguments);
            this.options = undefined;
          },
        };
      lib/my-addon/addon/index.js: |
        export default 1;
    run: |
      npm pkg set "ember-addon.paths[]=lib/my-addon"
      npx ember build --environment=development
---

ember-cli sets `project` and `options` in the hook of the parent class.
