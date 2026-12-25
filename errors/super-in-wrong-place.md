---
title: "`super` or `this._super` is in the wrong kind of class"
stage: build
messages:
  - text: "'super' is only allowed in object methods and classes. (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.14.0"
  - text: "super is only allowed in object methods and classes (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.0.0 <7.14.0"
  - text: "Must call super constructor in derived class before accessing 'this' or returning from derived constructor"
    package: "@glimmer/component"
    note: "A `ReferenceError` from the browser, when the component renders."
fixes:
  - kind: change-code
    when: "The code is in a native class"
    steps: |
      Call `super` first in the constructor, with all arguments.

      ```diff
       constructor() {
      -  this._super(...arguments);
      +  super(...arguments);
         this.count = 0;
       }
      ```
  - kind: change-code
    when: "The code is in `.extend({ })`"
    steps: |
      ```diff
      -init: function () {
      -  super.init();
      +init() {
      +  this._super(...arguments);
       },
      ```
related:
  - super-not-called-in-init
  - class-and-object-syntax
---

`this._super()` belongs to `.extend({ })`, and `super` belongs to native classes. JavaScript does not let a constructor use `this` before it calls `super()`.
