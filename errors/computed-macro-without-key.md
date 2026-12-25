---
title: "A computed macro was used without the key that it needs"
stage: runtime
messages:
  - text: "You attempted to use @alias as a decorator directly, but it requires a `altKey` parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @${name} as a decorator directly, but it requires at least one dependent key parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @empty as a decorator directly, but it requires a `dependentKey` parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @notEmpty as a decorator directly, but it requires a `dependentKey` parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @none as a decorator directly, but it requires a `dependentKey` parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @not as a decorator directly, but it requires a `dependentKey` parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @bool as a decorator directly, but it requires a `dependentKey` parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @match as a decorator directly, but it requires `dependentKey` and `regexp` parameters"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @equal as a decorator directly, but it requires `dependentKey` and `value` parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @gt as a decorator directly, but it requires `dependentKey` and `value` parameters"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @gte as a decorator directly, but it requires `dependentKey` and `value` parameters"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @lt as a decorator directly, but it requires `dependentKey` and `value` parameters"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @lte as a decorator directly, but it requires `dependentKey` and `value` parameters"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @oneWay as a decorator directly, but it requires a `dependentKey` parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @readOnly as a decorator directly, but it requires a `dependentKey` parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @deprecatingAlias as a decorator directly, but it requires `dependentKey` and `options` parameters"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @sum as a decorator directly, but it requires a `dependentKey` parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @max as a decorator directly, but it requires a `dependentKey` parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @min as a decorator directly, but it requires a `dependentKey` parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @map as a decorator directly, but it requires atleast `dependentKey` and `callback` parameters"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @mapBy as a decorator directly, but it requires `dependentKey` and `propertyKey` parameters"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @filter as a decorator directly, but it requires atleast `dependentKey` and `callback` parameters"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @filterBy as a decorator directly, but it requires atleast `dependentKey` and `propertyKey` parameters"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @uniq/@union as a decorator directly, but it requires atleast one dependent key parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @uniqBy as a decorator directly, but it requires `dependentKey` and `propertyKey` parameters"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @intersect as a decorator directly, but it requires atleast one dependent key parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @setDiff as a decorator directly, but it requires atleast one dependent key parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @collect as a decorator directly, but it requires atleast one dependent key parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @sort as a decorator directly, but it requires atleast an `itemsKey` parameter"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: '`mapBy` computed macro expects a property string for its second argument, perhaps you meant to use "map"'
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "`setDiff` computed macro requires exactly two dependent arrays."
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The `sort` computed macro can either be used with an array of sort properties or with a sort function. If used with an array of sort properties, it must receive exactly two arguments: the key of the array to sort, and the key of the array of sort properties. If used with a sort function, it may receive up to three arguments: the key of the array to sort, an optional additional array of dependent keys for the computed property, and the sort function."
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The final parameter provided to map must be a callback function"
    package: "ember-source"
    versions: ">=3.9.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The final parameter provided to filter must be a callback function"
    package: "ember-source"
    versions: ">=3.9.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The second parameter provided to map must either be the callback or an array of additional dependent keys"
    package: "ember-source"
    versions: ">=3.9.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The second parameter provided to filter must either be the callback or an array of additional dependent keys"
    package: "ember-source"
    versions: ">=3.9.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Pass the name of the property that the macro reads.

      ```diff
      -@alias name;
      +@alias("user.name") name;
      ```

      Or replace the macro with a getter, which has no key to forget.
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
        import { empty } from "@ember/object/computed";

        export class Cart {
          items = [];

          @empty isEmpty;
        }

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - computed-macros-deprecated
---

Macros such as `@alias` and `@filterBy` read another property of the same object, so they need its name.
