---
title: "The svg-jar codemod can't find an icon"
stage: build
messages:
  - text: '"${icon}" not found in any source directory'
    package: "@svg-jar/codemod"
    note: "A warning. Reproduced with 0.0.1."
fixes:
  - kind: change-code
    steps: |
      The codemod leaves `{{svgJar "…"}}` in the file for each icon in the list. Replace them by hand, with an import of the icon:

      ```diff
      -import svgJar from "ember-svg-jar/helpers/svg-jar";
      +import AlertNote from "../../public/icons/alert-note.svg";

      -<template>{{svgJar "alert-note"}}</template>
      +<template><AlertNote /></template>
      ```

      Icons in a subfolder are often on the list. ember-svg-jar finds them by their file name, and version 0.0.1 of the codemod does not.
reproductions:
  - packages:
      "@svg-jar/codemod": "0.0.1"
      node: "24.24.0"
    project: |
      mkdir my-app
      cd my-app
      pnpm init
    files:
      app/components/alert.gjs: |
        import svgJar from "ember-svg-jar/helpers/svg-jar";

        <template>{{svgJar "alert-note"}}</template>
    run: |
      mkdir -p public/icons
      pnpm dlx @svg-jar/codemod@0.0.1
related:
  - strict-template-value-not-in-scope
links:
  - title: "@svg-jar/codemod"
    url: https://github.com/svg-jar/codemod
---

`@svg-jar/codemod` moves an app from ember-svg-jar, which does not work with Vite, to `@svg-jar/plugin`. It looks for the file of each icon, and skips a call when there is none.

If you miss the warning, the build can stop later with "Attempted to resolve a component or helper in a strict mode template, but that value was not in scope: svgJar".
