---
title: "The macros of `@ember/object/computed` are deprecated"
stage: runtime
messages:
  - text: "`${name}` from `@ember/object/computed` is deprecated. Use a getter instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "`${name}` from `@ember/object/computed` is deprecated. Use a getter with native array methods instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
fixes:
  - kind: change-code
    steps: |
      Write a getter.

      ```diff
      -@filterBy("items", "inStock", true) available;
      -@gt("total", 100) hasFreeShipping;
      +get available() {
      +  return this.items.filter((item) => item.inStock === true);
      +}
      +get hasFreeShipping() {
      +  return this.total > 100;
      +}
      ```

      A classic `computed` that depends on the macro does not see changes of a getter, so change it to a getter too.
links:
  - title: "The equivalent of each macro"
    url: https://deprecations.emberjs.com/id/deprecate-computed-macros
  - title: "The equivalent of each array macro"
    url: https://deprecations.emberjs.com/id/deprecate-array-computed-macros
---

A getter updates by itself when it reads tracked state, so it does not need a list of keys. The array macros are removed in ember-source 8.0, and the others in 9.0.
