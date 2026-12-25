---
title: "`@ember/reactive/collections` does not exist in ember-source older than 6.8"
stage: boot
messages:
  - text: "Could not find module `@ember/reactive/collections` imported from `${module}`"
    package: "loader.js"
    note: "Classic builds with ember-cli."
fixes:
  - kind: install-polyfill
    when: "You are on ember-source 5.12 to 6.7"
    package: "ember-reactive-collections-polyfill"
    url: "https://github.com/NullVoxPopuli/ember-reactive-collections-polyfill"
    steps: |
      Add the Babel plugin `ember-reactive-collections-polyfill/babel-plugin` to every package that imports the module. Each package compiles its own code, so a plugin in the app does not change an addon.

      ```js
      // babel.config.mjs
      import { fileURLToPath } from "node:url";

      export default {
        plugins: [
          fileURLToPath(import.meta.resolve("ember-reactive-collections-polyfill/babel-plugin")),
        ],
      };
      ```
  - kind: upgrade-addon
    when: "You can upgrade"
    package: "ember-source"
    version: ">=6.8.0"
    steps: |
      `trackedArray`, `trackedObject`, `trackedMap`, `trackedSet`, `trackedWeakMap` and `trackedWeakSet` are built in from 6.8 on.
---

ember-source 6.8 added `trackedArray` and the other tracked collections in `@ember/reactive/collections`. Older versions do not have the module.
