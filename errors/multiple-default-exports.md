---
title: "A file has two default exports, or two `<template>` tags"
stage: build
messages:
  - text: "[PARSE_ERROR] A module cannot have multiple default exports."
    package: "vite"
    note: "From `vite build`. Seen in 8.4.6."
  - text: 'Duplicate export "default"'
    package: "rollup"
    note: "From builds that use Rollup, such as Vite 7 and older. Seen in Rollup 4.71.1."
  - text: "Identifier '.default' has already been declared"
    package: "vite"
    note: "From the browser (Chrome), with the development server."
  - text: "Only one default export allowed per module. (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.0.0"
  - text: "error TS2528: A module cannot have multiple default exports."
    package: "typescript"
fixes:
  - kind: change-code
    steps: |
      A `<template>` that is not in a class and not assigned to a name is the default export. Give the other ones a name.

      ```diff
      -<template>One row</template>
      +const Row = <template>One row</template>;

       <template><Row /></template>
      ```

      If the component has a class, move `<template>` into the class.
reproductions:
  - packages:
      ember-source: "7.5.0"
      "@babel/core": "8.1.9"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
      pnpm add -D @babel/core@8.1.9
    files:
      app/templates/application.gjs: |
        <template>One</template>

        <template>Two</template>
    run: pnpm build
related:
  - component-template-set-twice
  - gjs-parse-error
---

`<template>…</template>` at the top level of a file means `export default <template>…</template>`. The build reports the second one. The development server does not check this, so there the browser reports it. A classic build with ember-cli 5.12 reported nothing for two default exports.
