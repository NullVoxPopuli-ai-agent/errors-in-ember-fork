---
title: "`new` was used where Ember needs `create()` or a function call"
stage: runtime
messages:
  - text: "using `new` with EmberObject has been deprecated. Please use `create` instead, or consider using native classes without extending from EmberObject."
    package: "ember-source"
    versions: ">=3.6.0 <3.11.0"
    note: "A deprecation warning, with the id `object.new-constructor`."
  - text: "`new A()` has been deprecated, please update to calling A as a function: `A()`"
    package: "ember-source"
    versions: ">=3.6.0 <3.11.0"
    note: "A deprecation warning, with the id `array.new-array-wrapper`."
  - text: "You cannot create an Ember Array with `new A()`, please update to calling A as a function: `A()`"
    package: "ember-source"
    versions: ">=3.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      ```diff
      -let list = new A([1, 2]);
      +let list = [1, 2];
      -let person = new Person({ name: "Tom" });
      +let person = Person.create({ name: "Tom" });
      ```

      A class that does not extend an Ember class works with `new`.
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
        import { NativeArray } from "@ember/array";
        import { A } from "@ember/array";

        export const names = new A(["Ada"]);

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: object-new-constructor"
    url: https://deprecations.emberjs.com/id/object-new-constructor
  - title: "Deprecation guide: array-new-array-wrapper"
    url: https://deprecations.emberjs.com/id/array-new-array-wrapper
---

Ember classes from before native classes set themselves up in `create()`.
