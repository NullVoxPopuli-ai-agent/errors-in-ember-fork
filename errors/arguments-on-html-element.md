---
title: "An `@argument` was passed to an HTML element"
stage: build
messages:
  - text: "${attributeName} is not a valid attribute name. @arguments are only allowed on components, but the tag for this element (`${tag}`) is a regular, non-component HTML element."
    package: "ember-source"
    versions: ">=3.19.0"
fixes:
  - kind: change-code
    steps: |
      Remove the `@` for an attribute. If you meant a component, start its name with a capital letter.

      ```diff
      -<button @type="button">Save</button>
      +<button type="button">Save</button>
      ```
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
        <template><div @name="Ada"></div></template>
    run: pnpm build
---

Only components take arguments. An HTML element has attributes.
