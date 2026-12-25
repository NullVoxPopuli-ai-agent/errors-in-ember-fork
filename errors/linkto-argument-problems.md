---
title: "`<LinkTo>` got arguments that do not fit together"
stage: runtime
messages:
  - text: "You must provide at least one of the `@route`, `@model`, `@models` or `@query` argument to `<LinkTo>`."
    package: "ember-source"
    versions: ">=3.10.0 <4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You must provide at least one of the `@route`, `@model`, `@models` or `@query` arguments to `<LinkTo>`."
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You must provide one or more parameters to the link-to component."
    package: "ember-source"
    versions: ">=2.11.0 <3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You must provide one or more parameters to the `{{link-to}}` component."
    package: "ember-source"
    versions: ">=3.10.0 <3.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You must provide one or more parameters to the `{{link-to}}` component. ${loc}"
    package: "ember-source"
    versions: ">=3.10.0 <4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot provide both the `@model` and `@models` arguments to the <LinkTo> component."
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The `@route` argument to the <LinkTo> component must be a string"
    package: "ember-source"
    versions: ">=3.27.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The `@models` argument to the <LinkTo> component must be an array."
    package: "ember-source"
    versions: ">=3.27.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The `@query` argument to the <LinkTo> component must be an object."
    package: "ember-source"
    versions: ">=3.27.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The `@${state}Class` argument to the <LinkTo> component must be a string or boolean"
    package: "ember-source"
    versions: ">=3.27.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      | Argument | Value |
      | --- | --- |
      | `@route` | a string |
      | `@model` | one model or id |
      | `@models` | an array, such as `(array 1 2)`. Not together with `@model` |
      | `@query` | an object, such as `(hash page=2)` |

      At least one of them is needed. If `@route` comes from a variable, check that it is set on the first render.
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
        import { LinkTo } from "@ember/routing";

        <template><LinkTo>Home</LinkTo></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

`<LinkTo>` checks its arguments when it renders.
