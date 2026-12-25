---
title: "`@action` is not on a method"
stage: runtime
messages:
  - text: "The @action decorator may only be passed a method when used in classic classes. You should decorate methods directly in native classes"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The @action decorator must be applied to methods when used in native classes"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The action() decorator must be passed a method when used in classic classes"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      ```diff
      -@action save = () => {};
      +@action
      +save() {}
      ```

      An arrow function field is already bound, so it does not need `@action`.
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
        import { action } from "@ember/object";

        export class Cart {
          @action total = 0;
        }

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

`@action` binds a method to its object. A field, a getter or a value has nothing to bind.
