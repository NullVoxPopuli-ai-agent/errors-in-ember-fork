---
title: "`@computed` is used in a way that it does not support"
stage: runtime
messages:
  - text: "You attempted to pass a computed property instance to computed(). Computed property instances are decorator functions, and cannot be passed to computed() because they cannot be turned into decorators twice"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "@computed can only be used on accessors or fields, attempted to use it with ${keyName} but that was a method. Try converting it to a getter (e.g. `get ${keyName}() {}`)"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "@computed can only be used on empty fields. ${keyName} has an initial value (e.g. `${keyName} = someValue`)"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "@computed can only be used directly as a native decorator. If you're using tracked in classic classes, add parenthesis to call it like a function: computed()"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Attempted to apply a computed property that already has a getter/setter to a ${keyName}, but it is a method or an accessor. If you passed @computed a function or getter/setter (e.g. `@computed({ get() { ... } })`), then it must be applied to a field"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Attempted to use @computed on ${keyName}, but it did not have a getter or a setter. You must either pass a get a function or getter/setter to @computed directly (e.g. `@computed({ get() { ... } })`) or apply @computed directly to a getter/setter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Only one computed property decorator can be applied to a class field or accessor, but '${key}' was decorated twice. You may have added the decorator to both a getter and setter, which is unecessary."
    package: "ember-source"
    versions: ">=3.10.0 <3.17.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Only one computed property decorator can be applied to a class field or accessor, but '${key}' was decorated twice. You may have added the decorator to both a getter and setter, which is unnecessary."
    package: "ember-source"
    versions: ">=3.17.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Computed properties must receive a getter or a setter, you passed none."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Computed properties that define a setter using the new syntax cannot be read-only"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Ember.computed expects a function or an object as last argument."
    package: "ember-source"
    versions: ">=2.11.0 <2.16.4"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "computed expects a function or an object as last argument."
    package: "ember-source"
    versions: ">=2.16.4"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Config object passed to computed can only contain `get` or `set` keys."
    package: "ember-source"
    versions: ">=2.16.4 <3.2.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Config object passed to computed can only contain `get` and `set` keys."
    package: "ember-source"
    versions: ">=3.2.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "A computed property key must be a string"
    package: "ember-source"
    versions: ">=2.11.0 <2.12.2"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "A computed property key must be a string, you passed ${pattern} ${pattern}"
    package: "ember-source"
    versions: ">=2.12.2"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      In a native class, put `@computed` with its keys above a getter. In most cases you can drop it and use `@tracked` for the state.

      ```js
      @computed("first", "last")
      get fullName() {
        return `${this.first} ${this.last}`;
      }
      ```

      In a classic class, call it: `fullName: computed("first", "last", function () { … })`.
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
        import { computed } from "@ember/object";

        export class Cart {
          @computed("items")
          total() {
            return 0;
          }
        }

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

`computed` works both as a decorator and as a function. The message says which of the two it saw, and what was missing.
