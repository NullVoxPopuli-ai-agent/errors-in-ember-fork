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
  - text: "[PARSE_ERROR] Unexpected JSX expression"
    package: "vite"
    note: "From `vite build`, in apps where Babel does not read `.js` files. Seen in 8.4.6."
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
reproductions:
  - packages:
      ember-source: "7.5.0"
      vite: "8.4.6"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
      pnpm add -D vite@8.4.6
    files:
      app/templates/application.gjs: |
        import Demo from '../components/demo';

        <template><Demo /></template>
      app/components/demo.js: |
        <template>
          <p>Hello</p>
        </template>
    run: pnpm build
related:
  - gjs-parse-error
---

Only `.gjs` and `.gts` files can have `<template>`. In other files, Babel reads the `/` of `</template>` as the start of a regular expression. That is why the position is at the closing tag.
