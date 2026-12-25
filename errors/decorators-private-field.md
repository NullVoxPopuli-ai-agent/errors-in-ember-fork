---
title: "A decorator is on a private field"
stage: build
messages:
  - text: "cannot decorate private field"
    package: "decorator-transforms"
    versions: ">=1.1.0 <1.2.0 || >=1.2.1"
  - text: "Invalid or unexpected token"
    package: "decorator-transforms"
    note: "A `SyntaxError` from the browser (Chrome), when it loads the file. The build passes. Seen with decorator-transforms 2.4.0."
  - text: "Property value expected type of string but got undefined"
    package: "ember-cli-babel"
    note: "From a classic build. Seen with ember-cli 5.12 and @babel/core 7.29."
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

In an app on Vite, the build can leave the decorator in the output. Chrome does not support decorators, so the page then fails with a message that does not name the field.
