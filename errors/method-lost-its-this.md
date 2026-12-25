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
  - text: "Cannot convert undefined or null to object"
    package: "ember-source"
    source: https://discuss.emberjs.com/t/20639
    note: "The text of the browser. A built-in method in a template, such as `(this.selectedFiles.includes file)`."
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
  - kind: change-code
    when: "It is a method of an array, a `Map` or another object that is not yours"
    steps: |
      Call it from a function in your class, and use that in the template:

      ```js
      isSelected = (file) => this.selectedFiles.includes(file);
      ```

      ```hbs
      checked={{this.isSelected file}}
      ```
---

JavaScript sets `this` from the way that a function is called. A template takes the function off the object and calls it later, so `this` is gone unless the method is bound.
