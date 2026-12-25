---
title: "An Ember array method was used on an array query param"
stage: runtime
messages:
  - text: "`${name}` was used on the array value of a query param. This value becomes a native array. Use native array methods, and assign a new array to the property to change the query param."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
fixes:
  - kind: change-code
    steps: |
      Use native methods, and assign a new array to change the query param.

      ```diff
      -this.tags.pushObject("new");
      +this.tags = [...this.tags, "new"];
      ```
---

The router wraps the value of an array query param in `A()`. In ember-source 8.0 the value is a native array.
