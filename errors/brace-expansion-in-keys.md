---
title: "A dependent key has a brace pattern that Ember can't read"
stage: runtime
messages:
  - text: 'Brace expanded properties cannot contain spaces, e.g. "user.{firstName, lastName}" should be "user.{firstName,lastName}"'
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Brace expanded properties have to be balanced and cannot be nested, pattern: ${pattern}"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent key passed to `Ember.computed.${name}` shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=2.17.0 <3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent key passed to `Ember.computed.mapBy` shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=2.17.0 <3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent key passed to `Ember.computed.filterBy` shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=2.17.0 <3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent key passed to `Ember.computed.uniqBy` shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=2.17.0 <3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent key passed to `computed.${name}` shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=3.0.0 <4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent key passed to `computed.mapBy` shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=3.0.0 <4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent key passed to `computed.filterBy` shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=3.0.0 <4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent key passed to `computed.uniqBy` shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=3.0.0 <4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent key passed to `${name}` computed macro shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent key passed to `mapBy` computed macro shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent key passed to `filterBy` computed macro shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent key passed to `uniqBy` computed macro shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent keys passed to Ember.computed.${predicateName}() can't have spaces."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent keys passed to `Ember.computed.${name}` shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=2.17.0 <3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent keys passed to `Ember.computed.setDiff` shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=2.17.0 <3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent keys passed to computed.${predicateName}() can't have spaces."
    package: "ember-source"
    versions: ">=3.0.0 <4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent keys passed to `computed.${name}` shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=3.0.0 <4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent keys passed to `computed.setDiff` shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=3.0.0 <4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent keys passed to `${predicateName}` computed macro can't have spaces."
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent keys passed to `${name}` computed macro shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Dependent keys passed to `setDiff` computed macro shouldn't contain brace expanding pattern."
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Remove spaces, and do not nest braces.

      ```diff
      -@computed("user.{first, last}")
      +@computed("user.{first,last}")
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

        export const Person = EmberObject.extend({
          fullName: computed("name.{first, last}", function () {
            return "";
          }),
        });

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

`user.{first,last}` is short for two keys. Ember splits it with a simple rule that does not allow spaces or a second level.
