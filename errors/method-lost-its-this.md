---
title: "A method that a template passed around lost its `this`"
stage: runtime
messages:
  - text: "You accessed `this.${property}` from a function passed to the ${source}, but the function itself was not bound to a valid `this` context. Consider updating to usage of `@action`."
    package: "ember-source"
    versions: ">=3.11.0 <3.25.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You accessed `this.${property}` from a function passed to the ${source}, but the function itself was not bound to a valid `this` context. Consider updating to use a bound function (for instance, use an arrow function, `() => {}`)."
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "You accessed `this[${property}]` from a function passed to the ${source}, but the function itself was not bound to a valid `this` context. Consider updating to use a bound function (for instance, use an arrow function, `() => {}`)."
    package: "ember-source"
    versions: ">=5.6.0"
fixes:
  - kind: change-code
    steps: |
      Add `@action` to the method, or write it as an arrow function field.

      ```diff
      +import { action } from "@ember/object";
      +
       class Menu extends Component {
      +  @action
         close() {
           this.isOpen = false;
         }
       }
      ```
---

JavaScript sets `this` from the way that a function is called. A template takes the function off the object and calls it later, so `this` is gone unless the method is bound.
