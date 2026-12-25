---
title: "`this.args` does not exist in a classic component"
stage: runtime
messages:
  - text: "this.args is undefined"
    package: "ember-source"
    note: "The text of Firefox. Chrome says `Cannot read properties of undefined`, with the name of the argument."
fixes:
  - kind: change-code
    steps: |
      Use a Glimmer component:

      ```diff
      -import Component from "@ember/component";
      +import Component from "@glimmer/component";
      ```

      It has no `didRender` or `didInsertElement`. Use a modifier for those.
  - kind: change-code
    when: "You want to keep the classic component"
    steps: |
      Read the argument from `this`: `this.onResize`, not `this.args.onResize`.
related:
  - glimmer-component-glimmerjs-hooks
  - method-lost-its-this
links:
  - title: "Forum: When is this.args not defined?"
    url: https://discuss.emberjs.com/t/19758
---

Both classes are called `Component`, and only the import shows which one it is. A classic component puts its arguments on the component itself.
