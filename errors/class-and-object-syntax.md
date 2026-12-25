---
title: "A class is written like an object, or an object like a class"
stage: build
messages:
  - text: "Unexpected token (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.0.0"
  - text: "Missing semicolon. (${line}:${column})"
    package: "@babel/parser"
    note: "For `name: value` in a class. Seen in 7.29 with the plugins of a new app."
  - text: 'Unexpected token, expected "," (${line}:${column})'
    package: "@babel/parser"
    versions: ">=7.0.0"
    note: "For methods without a comma in `.extend({ })`."
  - text: "Invalid shorthand property initializer. (${line}:${column})"
    package: "@babel/parser"
    note: "For `name = value` in `.extend({ })`. Seen in 7.16.12 and later."
fixes:
  - kind: change-code
    when: "The code is in a class"
    steps: |
      ```diff
       export default class Card extends Component {
      -  size: 1,
      +  size = 1;

      -  open: function () {},
      +  open() {}

      -  const label = "a";
      +  label = "a";
       }
      ```
  - kind: change-code
    when: "The code is in `.extend({ })`"
    steps: |
      ```diff
       export default EmberObject.extend({
      -  size = 1
      +  size: 1,

      -  open() {}
      +  open() {},
         close() {},
       });
      ```
related:
  - super-in-wrong-place
  - gjs-parse-error
---

These are common while `.extend({ })` turns into a native class. An object has `name: value` with commas between. A class has `name = value;` and methods with nothing between.

The `ember-native-class-codemod` package makes this change for a whole app.
