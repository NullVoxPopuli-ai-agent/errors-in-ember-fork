---
title: "`...attributes` is in the wrong place"
stage: build
messages:
  - text: "Illegal use of ...attributes"
    package: "ember-source"
    versions: ">=5.9.0"
  - text: "...attributes is an invalid path ${location}"
    package: "ember-source"
    versions: ">=3.3.0 <3.4.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'Using "...attributes" can only be used in the element position e.g. <div ...attributes />. It cannot be used as a path. ${location}'
    package: "ember-source"
    versions: ">=3.4.0 <3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "`...attributes` can only be used in the element position e.g. `<div ...attributes />`. It cannot be used as a path. ${location}"
    package: "ember-source"
    versions: ">=3.10.0 <5.9.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Write `...attributes` on an element or a component, without braces, and not in a block or as a value.

      ```hbs
      <div class="card" ...attributes>{{yield}}</div>
      ```
---

`...attributes` marks the element that gets the attributes and modifiers from the caller.
