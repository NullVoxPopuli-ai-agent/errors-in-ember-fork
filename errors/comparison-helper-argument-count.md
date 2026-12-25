---
title: "`eq`, `and`, `not` or another built-in comparison got the wrong number of arguments"
stage: runtime
messages:
  - text: "`eq` expects exactly two arguments, but received ${count}."
    package: "ember-source"
    versions: ">=7.1.0"
  - text: "`gt` expects exactly two arguments, but received ${count}."
    package: "ember-source"
    versions: ">=7.1.0"
  - text: "`gte` expects exactly two arguments, but received ${count}."
    package: "ember-source"
    versions: ">=7.1.0"
  - text: "`lt` expects exactly two arguments, but received ${count}."
    package: "ember-source"
    versions: ">=7.1.0"
  - text: "`lte` expects exactly two arguments, but received ${count}."
    package: "ember-source"
    versions: ">=7.1.0"
  - text: "`neq` expects exactly two arguments, but received ${count}."
    package: "ember-source"
    versions: ">=7.1.0"
  - text: "`and` expects at least two arguments, but received ${count}."
    package: "ember-source"
    versions: ">=7.1.0"
  - text: "`or` expects at least two arguments, but received ${count}."
    package: "ember-source"
    versions: ">=7.1.0"
  - text: "`not` expects exactly one argument, but received ${count}."
    package: "ember-source"
    versions: ">=7.1.0"
  - text: "The `element` helper takes a single positional argument"
    package: "ember-source"
    versions: ">=7.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The `element` helper does not take any named arguments"
    package: "ember-source"
    versions: ">=7.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The argument passed to the `element` helper must be a string"
    package: "ember-source"
    versions: ">=7.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The argument passed to the `element` helper must be a string (you passed `${tagName}`)"
    package: "ember-source"
    versions: ">=7.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      `eq`, `neq`, `gt`, `gte`, `lt` and `lte` take two arguments. `and` and `or` take two or more. `not` takes one. `element` takes one string.

      If the template worked with `ember-truth-helpers`, which accepts more forms, import the helper from that addon, or change the call.

      ```diff
      -{{#if (not @a @b)}}
      +{{#if (not (or @a @b))}}
      ```
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        <template>{{if (eq 1) "same" "different"}}</template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

ember-source 7.1 has these helpers built in. They are stricter than the addon that had them before.
