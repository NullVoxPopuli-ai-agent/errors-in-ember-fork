---
title: "`...attributes` is in the wrong place"
stage: build
messages:
  - text: "Illegal use of ...attributes"
    package: "ember-source"
    versions: ">=5.9.0"
fixes:
  - kind: change-code
    steps: |
      Write `...attributes` on an element or a component, and not in a block or as a value.

      ```hbs
      <div class="card" ...attributes>{{yield}}</div>
      ```
---

`...attributes` marks the element that gets the attributes and modifiers from the caller.
