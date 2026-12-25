---
title: "`renderComponent` does not exist in ember-source older than 6.8"
stage: runtime
messages:
  - text: "Could not find module `@ember/renderer` imported from `${module}`"
    package: "loader.js"
    note: "Classic builds with ember-cli."
  - text: '"renderComponent" is not exported by "${file}"'
    package: "vite"
    note: "The file is `@ember/renderer` in ember-source."
fixes:
  - kind: upgrade-addon
    package: "ember-source"
    version: ">=6.8.0"
  - kind: change-code
    when: "You support older versions"
    steps: |
      Import it only where it exists.

      ```js
      import { dependencySatisfies, importSync, macroCondition } from "@embroider/macros";

      let renderComponent;
      if (macroCondition(dependencySatisfies("ember-source", ">=6.8.0"))) {
        renderComponent = importSync("@ember/renderer").renderComponent;
      }
      ```
---

`renderComponent` renders a component into any element, without a route. It came with ember-source 6.8. The module `@ember/renderer` is older, so in some versions only the name is missing.
