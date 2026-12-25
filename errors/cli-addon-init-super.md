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
---

ember-cli sets `project` and `options` in the hook of the parent class.
