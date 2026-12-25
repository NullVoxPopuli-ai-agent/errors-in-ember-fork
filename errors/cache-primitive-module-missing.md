---
title: "`@glimmer/tracking/primitives/cache` does not exist in ember-source older than 3.22"
stage: boot
messages:
  - text: "Could not find module `@glimmer/tracking/primitives/cache` imported from `${module}`"
    package: "loader.js"
    note: "Classic builds with ember-cli."
  - text: "Ember._createCache is not a function"
    package: "ember-source"
    versions: "<3.22.0"
    note: "The text of the browser. An addon that compiles its imports to the `Ember` global fails this way, and not with the module name."
fixes:
  - kind: install-polyfill
    when: "You can't upgrade ember-source yet"
    package: "ember-cache-primitive-polyfill"
    version: "^1.0.1"
    url: "https://github.com/ember-polyfills/ember-cache-primitive-polyfill"
    steps: |
      Install it in the package that has the import.
  - kind: upgrade-addon
    when: "You can upgrade"
    package: "ember-source"
    version: ">=3.28.0"
    steps: |
      `createCache` and `getValue` are built in from 3.22 on.
affects:
  - packages:
      "ember-source": "<3.22.0"
reproductions:
  - packages:
      ember-source: "2.18.2"
    project: |
      npx ember-cli@3.0.4 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=2.18.2
      npm install --legacy-peer-deps
    files:
      app/initializers/run.js: |
        import { createCache } from '@glimmer/tracking/primitives/cache';

        export default {
          name: 'run',

          initialize() {
            createCache(() => 1);
          },
        };
    run: npx ember serve
    result: Open the page, and look at the browser console.
related:
  - cached-decorator-misuse
---

Addons such as resources and data libraries use this module to keep the result of a function.
