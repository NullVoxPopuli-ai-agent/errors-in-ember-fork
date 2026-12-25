---
title: "`compile` runs without the rest of Ember"
stage: runtime
messages:
  - text: "Cannot call `compile` with only the template compiler loaded. Please load `ember.debug.js` or `ember.prod.js` prior to calling `compile`."
    package: "ember-source"
    versions: "<7.0.0"
fixes:
  - kind: change-config
    when: "You use Embroider with webpack, and Ember 3.27 or newer"
    steps: |
      Turn on all static options in `ember-cli-build.js`:

      ```js
      return require("@embroider/compat").compatBuild(app, Webpack, {
        staticAddonTrees: true,
        staticAddonTestSupportTrees: true,
        staticHelpers: true,
        staticModifiers: true,
        staticComponents: true,
      });
      ```
  - kind: change-code
    when: "Your own code compiles templates in the browser"
    steps: |
      Compile templates in the build instead: write `.gjs` files, or use `hbs` from `ember-cli-htmlbars` in tests.
related:
  - precompile-template-at-runtime
  - embroider-static-options-removed
links:
  - title: "emberjs/ember.js issue 19568"
    url: https://github.com/emberjs/ember.js/issues/19568
---

`compile` makes a template in the browser. It needs both the compiler and Ember. With only some static options, the build can load the compiler alone.
