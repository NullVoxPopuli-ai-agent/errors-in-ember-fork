---
title: "`A()` and Ember's array mixins are deprecated"
stage: runtime
messages:
  - text: "`A` from `@ember/array` is deprecated. Use a native array or `trackedArray` from `@ember/reactive/collections` instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "The `EmberArray` mixin is deprecated. Use native arrays and array methods instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "The `MutableArray` mixin is deprecated. Use native arrays and array methods instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "The `NativeArray` mixin is deprecated. Use native arrays and array methods instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
fixes:
  - kind: change-code
    when: "The call is in your own code"
    steps: |
      Use `trackedArray` when a template has to follow changes, and a plain array when nothing changes it.

      ```diff
      -import { A } from "@ember/array";
      +import { trackedArray } from "@ember/reactive/collections";

      -tags = A(["ember"]);
      +tags = trackedArray(["ember"]);

      -this.tags.pushObject("vite");
      +this.tags.push("vite");
      ```
  - kind: install-polyfill
    when: "You want to keep `A()` for now"
    package: "ember-undeprecate-ember-a"
    url: "https://github.com/NullVoxPopuli/ember-undeprecate-ember-a"
    steps: |
      A Babel plugin moves the import to a copy of `A()` that does not use deprecated APIs. It needs ember-source 5.12 or newer. Add `ember-undeprecate-ember-a/babel-plugin` to each package that imports `A`. A plugin in the app does not change an addon.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        import { A } from "@ember/array";

        export const names = A(["Ada"]);

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - array-prototype-extensions-removed
---

Native arrays have an equivalent for each method that `A()` adds. ember-source 7.5 deprecated `A()`, and 8.0 removes it.
