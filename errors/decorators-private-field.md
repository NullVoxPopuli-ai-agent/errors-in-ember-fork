---
title: "A decorator is on a private field"
stage: build
messages:
  - text: "cannot decorate private field"
    package: "decorator-transforms"
    versions: ">=1.1.0 <1.2.0 || >=1.2.1"
fixes:
  - kind: change-code
    steps: |
      Decorators do not work on names with `#`. Rename the field.

      ```diff
      -@tracked #count = 0;
      +@tracked _count = 0;
      ```
---

Ember's decorators define a property on the class by its name. A private name can't be defined from outside.
