---
title: "`.volatile()` and `.property()` on computed properties were removed"
stage: runtime
messages:
  - text: "Setting a computed property as volatile has been deprecated. Instead, consider using a native getter with native class syntax."
    package: "ember-source"
    versions: ">=3.9.0 <4.0.0"
    note: "A deprecation warning, with the id `computed-property.volatile`."
  - text: "Setting dependency keys using the `.property()` modifier has been deprecated. Pass the dependency keys directly to computed as arguments instead. If you are using `.property()` on a computed property macro, consider refactoring your macro to receive additional dependent keys in its initial declaration."
    package: "ember-source"
    versions: ">=3.9.0 <4.0.0"
    note: "A deprecation warning, with the id `computed-property.property`."
fixes:
  - kind: change-code
    steps: |
      Use a native getter in place of `.volatile()`. Pass the keys to `computed` in place of `.property()`.

      ```diff
      -items: computed(function () { … }).property("list.[]"),
      +items: computed("list.[]", function () { … }),
      ```
links:
  - title: "Deprecation guide: computed-property-volatile"
    url: https://deprecations.emberjs.com/id/computed-property-volatile
  - title: "Deprecation guide: computed-property-property"
    url: https://deprecations.emberjs.com/id/computed-property-property
---

ember-source 3.9 deprecated both modifiers, and 4.0 removed them.
