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
related:
  - hbs-static-options
---

Glint turns `<template>` into a JavaScript template string to check it, and there `${name}` has a meaning. It then stops the whole type check, without the name of the file. To find the file, search `.gjs` and `.gts` files for `${` between `<template>` tags.

The build accepts the file and shows the text `${total}` on the page. A `$` before a mustache is fine: `${{@price}}`.
