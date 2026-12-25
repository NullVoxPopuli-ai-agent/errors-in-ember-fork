---
title: "Glint stops when a template contains `${name}`"
stage: types
messages:
  - text: "No interpolated values in template strings"
    package: "@glint/ember-tsc"
    note: "Seen in 1.15.0. The check is also in 1.0.0."
  - text: "No interpolated values in template strings"
    package: "@glint/core"
    note: "The check is in 1.0.0 and 1.5.2."
fixes:
  - kind: change-code
    when: "The template should show a value"
    steps: |
      ```diff
      -<template><p>${total}</p></template>
      +<template><p>{{total}}</p></template>
      ```
  - kind: change-code
    when: "The page should show the characters `${`"
    steps: |
      Write `&#36;{total}`, or put the text in a constant in the module and show that. A string inside the template, such as `{{"${total}"}}`, stops Glint too.
  - kind: change-code
    when: "You use an `hbs` tag"
    steps: |
      A template can't have JavaScript values in it. Pass them as arguments.
reproductions:
  - packages:
      ember-source: "7.5.0"
      "@glint/ember-tsc": "1.15.0"
      typescript: "6.0.3"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --layers typescript --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
      pnpm add -D @glint/ember-tsc@1.15.0 typescript@6.0.3
    files:
      app/templates/application.gts: |
        <template>
          <p>Total: ${total}</p>
        </template>
    run: pnpm ember-tsc --noEmit
related:
  - hbs-static-options
---

Glint turns `<template>` into a JavaScript template string to check it, and there `${name}` has a meaning. It then stops the whole type check, without the name of the file. To find the file, search `.gjs` and `.gts` files for `${` between `<template>` tags.

The build accepts the file and shows the text `${total}` on the page. A `$` before a mustache is fine: `${{@price}}`.

TypeScript 7 with `ember-content-mapper`, which new `ember.nvp` apps use, accepts the same file. Checked with @glint/ember-tsc 1.15.0.
