---
title: "`buildMacros` comes from `@embroider/macros/babel`"
stage: build
messages:
  - text: "Named export 'buildMacros' not found. The requested module '@embroider/macros' is a CommonJS module, which may not support all module.exports as named exports."
    package: "@embroider/macros"
    note: "Node prints it as a `SyntaxError`."
fixes:
  - kind: change-config
    steps: |
      ```diff
      -import { buildMacros } from "@embroider/macros";
      +import { buildMacros } from "@embroider/macros/babel";
      ```
links:
  - title: "embroider-build/embroider issue 2705"
    url: https://github.com/embroider-build/embroider/issues/2705
---

`@embroider/macros` is a CommonJS package, and Node can't see all of its exports from an ES module, such as `babel.config.mjs`. The path `/babel` has the functions for a Babel config.
