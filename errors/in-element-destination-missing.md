---
title: "`{{#in-element}}` has no element to render into"
stage: runtime
messages:
  - text: "You cannot pass a null or undefined destination element to in-element"
    package: "ember-source"
    versions: ">=3.20.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Can only pass null to insertBefore in in-element, received: ${value}"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Cannot find serialized cursor for `in-element`"
    package: "ember-source"
    versions: ">=3.1.0 <3.17.0"
fixes:
  - kind: change-code
    steps: |
      Render it only when the element exists.

      ```hbs
      {{#if this.destination}}
        {{#in-element this.destination insertBefore=null}}…{{/in-element}}
      {{/if}}
      ```

      In tests, the element has to be inside `#ember-testing`, or the page of the test has to include it.
---

The target often comes from `document.querySelector`, which gives `null` when the element is not on the page yet.
