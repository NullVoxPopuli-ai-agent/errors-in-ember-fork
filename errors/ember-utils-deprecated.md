---
title: "`isEmpty`, `isNone` and the rest of `@ember/utils` are deprecated"
stage: runtime
messages:
  - text: "`compare` from `@ember/utils` is deprecated. Use native JavaScript instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "`isEqual` from `@ember/utils` is deprecated. Use native JavaScript instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "`isBlank` from `@ember/utils` is deprecated. Use native JavaScript instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "`isEmpty` from `@ember/utils` is deprecated. Use native JavaScript instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "`isNone` from `@ember/utils` is deprecated. Use native JavaScript instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "`isPresent` from `@ember/utils` is deprecated. Use native JavaScript instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "`typeOf` from `@ember/utils` is deprecated. Use native JavaScript instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "`empty` from `@ember/object/computed` is deprecated. Use a getter instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "`notEmpty` from `@ember/object/computed` is deprecated. Use a getter instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "`none` from `@ember/object/computed` is deprecated. Use a getter instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
fixes:
  - kind: change-code
    steps: |
      Check for the types that the value can have.

      | Ember | JavaScript |
      | --- | --- |
      | `isNone(x)` | `x === null \|\| x === undefined` |
      | `isEmpty(string)` | `!string` |
      | `isEmpty(array)` | `!array?.length` |
      | `isBlank(string)` | `!string?.trim()` |
      | `isPresent(string)` | `Boolean(string?.trim())` |
      | `isEqual(a, b)` | `a === b` |
      | `typeOf(x)` | `typeof x` or `Array.isArray(x)` |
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
        import { isEmpty } from "@ember/utils";

        export const empty = isEmpty([]);

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

Each function accepts any type, and the answer is easy to guess wrong. `isEmpty({})` and `isEmpty(0)` are both `false`. ember-source 7.5 deprecated them, and 8.0 removes them.
