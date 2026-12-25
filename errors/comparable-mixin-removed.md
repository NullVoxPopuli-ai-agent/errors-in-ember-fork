---
title: "The `Comparable` mixin was removed"
stage: runtime
messages:
  - text: "The API deprecated by deprecate-comparable-mixin was removed in ember-source 7.5.0. The message was: The `Comparable` mixin is deprecated. Implement a `compare` method directly on your class instead.. Please see https://deprecations.emberjs.com/id/deprecate-comparable-mixin for more details."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "An error."
  - text: "The `Comparable` mixin is deprecated. Implement a `compare` method directly on your class instead."
    package: "ember-source"
    versions: ">=7.3.0 <7.5.0"
    note: "A deprecation warning, with the id `deprecate-comparable-mixin`."
fixes:
  - kind: change-code
    steps: |
      Write a `compare` method on the class, and drop the mixin.

      ```js
      class Rectangle {
        compare(other) {
          return Math.sign(this.area - other.area);
        }
      }
      ```
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/deprecate-comparable-mixin
---

`Comparable` was a private mixin whose only job was to say that an object has a `compare` method. ember-source 7.5 removed it.
