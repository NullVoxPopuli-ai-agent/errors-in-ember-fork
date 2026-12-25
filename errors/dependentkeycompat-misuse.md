---
title: "`@dependentKeyCompat` is not on a plain getter"
stage: runtime
messages:
  - text: "The @dependentKeyCompat decorator may only be passed a method when used in classic classes. You should decorate getters/setters directly in native classes"
    package: "ember-source"
    versions: ">=3.12.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The @dependentKeyCompat decorator must be applied to getters/setters when used in native classes"
    package: "ember-source"
    versions: ">=3.12.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @dependentKeyCompat on a property that already has been decorated with either @computed or @tracked. @dependentKeyCompat is only necessary for native getters that are not decorated with @computed."
    package: "ember-source"
    versions: ">=3.21.3 <3.22.2 || >=3.23.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The dependentKeyCompat() decorator must be passed a getter or setter when used in classic classes"
    package: "ember-source"
    versions: ">=3.12.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Put it on a native getter that a classic `computed` depends on. Remove it from fields with `@tracked` and from getters with `@computed`, because those already work with `computed`.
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
        import { dependentKeyCompat } from "@ember/object/compat";

        export class Cart {
          @dependentKeyCompat total = 0;
        }

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

A classic computed property can't see changes of a native getter. `@dependentKeyCompat` connects the two, so it only makes sense on a getter.
