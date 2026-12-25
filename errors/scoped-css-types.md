---
title: "TypeScript does not know `<style scoped>`"
stage: types
messages:
  - text: "Object literal may only specify known properties, and 'scoped' does not exist in type 'Partial<WithDataAttributes<HTMLStyleElementAttributes>>'."
    package: "typescript"
    note: "`TS2353`, from Glint."
  - text: "Cannot find type definition file for 'ember-scoped-css/types'."
    package: "typescript"
    note: "`TS2688`, with ember-scoped-css 3.0 or older."
fixes:
  - kind: change-config
    when: "The app has ember-scoped-css 3.1 or newer"
    steps: |
      Add the types of ember-scoped-css to `compilerOptions.types`, next to the ones that are there:

      ```jsonc
      // tsconfig.json
      "types": ["ember-scoped-css/types" /* , … */]
      ```
  - kind: upgrade-addon
    when: "`ember-scoped-css/types` is not found"
    package: "ember-scoped-css"
    version: "^3.5.4"
affects:
  - packages:
      ember-scoped-css: ">=1.0.0"
reproductions:
  - packages:
      ember-scoped-css: "3.5.4"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add -D ember-source@7.5.0 ember-scoped-css@3.5.4
    files:
      app/components/card.gts: |
        <template>
          <p class="hi">Hello</p>

          <style scoped>
            .hi {
              color: red;
            }
          </style>
        </template>
    run: pnpm ember-tsc --noEmit
related:
  - scoped-css-style-tag-lint
---

`scoped` and `inline` are not attributes of the HTML standard, so Glint does not have them. ember-scoped-css has its own types for them since 3.1.0.
