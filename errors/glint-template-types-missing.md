---
title: "The types of `@embroider/macros` need `@glint/template`"
stage: types
messages:
  - text: "Cannot find module '@glint/template' or its corresponding type declarations."
    package: "typescript"
    note: "In the type declarations of `@embroider/macros` 1.11 or newer, or of `@embroider/util`."
fixes:
  - kind: change-config
    steps: |
      Install it, even if you do not use Glint:

      ```sh
      pnpm add --save-dev @glint/template
      ```

      Or set `skipLibCheck: true` in `tsconfig.json`, so that TypeScript does not check the declarations of dependencies.
related:
  - rollup-declarations-without-glint
links:
  - title: "embroider-build/embroider issue 1452"
    url: https://github.com/embroider-build/embroider/issues/1452
  - title: "embroider-build/embroider issue 1356"
    url: https://github.com/embroider-build/embroider/issues/1356
---

`@glint/template` is an optional peer dependency, so the package manager does not install it and does not warn. The type declarations import it anyway.
