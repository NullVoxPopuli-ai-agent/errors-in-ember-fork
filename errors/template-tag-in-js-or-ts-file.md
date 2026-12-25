---
title: "A `.js` or `.ts` file contains `<template>` or JSX"
stage: build
messages:
  - text: "Unterminated regular expression. (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.14.0"
  - text: "Unterminated regular expression (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.0.0 <7.14.0"
  - text: 'This experimental syntax requires enabling one of the following parser plugin(s): "jsx", "flow", "typescript". (${line}:${column})'
    package: "@babel/parser"
    note: "Seen in 7.16.12 and later. When the TypeScript plugin is off."
  - text: "This experimental syntax requires enabling one of the following parser plugin(s): 'jsx, flow, typescript' (${line}:${column})"
    package: "@babel/parser"
    note: "Seen in 7.10.5 to 7.15. When the TypeScript plugin is off."
fixes:
  - kind: change-code
    when: "The file has `<template>`"
    steps: |
      Rename the file from `.js` to `.gjs`, or from `.ts` to `.gts`. Then add the extension to the imports of the file that have the old one.
  - kind: change-code
    when: "The file has JSX"
    steps: |
      Ember has no JSX. Use a template.

      ```diff
      -export const Card = ({ title }) => <h2>{title}</h2>;
      +export const Card = <template><h2>{{@title}}</h2></template>;
      ```
related:
  - gjs-parse-error
---

Only `.gjs` and `.gts` files can have `<template>`. In other files, Babel reads the `/` of `</template>` as the start of a regular expression. That is why the position is at the closing tag.
