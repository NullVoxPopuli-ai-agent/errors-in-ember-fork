---
title: "A classic component's `classNames` or `classNameBindings` is not an array"
stage: runtime
messages:
  - text: "Only arrays are allowed for 'classNameBindings'"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Only arrays of static class strings are allowed for 'classNames'. For dynamic classes, use 'classNameBindings'."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "classNameBindings must not have spaces in them: ${component}"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "classNameBindings must be non-empty strings: ${component}"
    package: "ember-source"
    versions: ">=2.18.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You must pass a path when binding a to a class name using classNameBindings"
    package: "ember-source"
    versions: ">=3.23.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot use class as an attributeBinding, use classNameBindings instead."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Illegal attributeBinding: '${prop}' is not a valid attribute name."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      ```js
      classNames: ["card"],
      classNameBindings: ["isActive:active"],
      attributeBindings: ["title"],
      ```

      A Glimmer component has none of these. Write the element and its class in the template.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        import Component from "@ember/component";

        class Panel extends Component {
          classNames = "panel";
        }

        <template><Panel /></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

A classic component makes its own wrapper element, and these lists describe it.
