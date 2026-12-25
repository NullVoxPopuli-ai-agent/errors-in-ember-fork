---
title: "`create()` got something that it does not accept"
stage: runtime
messages:
  - text: "EmberObject.create only accepts objects."
    package: "ember-source"
    versions: ">=3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "EmberObject.create no longer supports mixing in other definitions, use .extend & .create separately instead."
    package: "ember-source"
    versions: ">=3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "EmberObject.create no longer supports defining computed properties. Define computed properties using extend() or reopen() before calling create()."
    package: "ember-source"
    versions: ">=3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "EmberObject.create no longer supports defining methods that call _super."
    package: "ember-source"
    versions: ">=3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Use constructor instead of create"
    package: "ember-source"
    versions: ">=3.23.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "`actions` must be provided at extend time, not at create time, when Ember.ActionHandler is used (i.e. views, controllers & routes)."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0 || >=3.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "`actions` must be provided at extend time, not at create time, when ActionHandler is used (i.e. views, controllers & routes)."
    package: "ember-source"
    versions: ">=3.0.0 <3.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Expected hash or Mixin instance, got ${currentMixin}"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Pass only plain values to `create()`. Put methods, computed properties and mixins on the class.

      ```diff
      -Person.create({ name: computed(function () { … }) });
      +class Person extends EmberObject {
      +  get name() { … }
      +}
      +Person.create();
      ```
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
        import EmberObject, { computed } from "@ember/object";

        EmberObject.create({
          name: computed(function () {
            return "Ada";
          }),
        });

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - actions-name-clash
---

`create()` makes an instance and sets the values that you pass. Anything that changes the class itself has to come earlier.
