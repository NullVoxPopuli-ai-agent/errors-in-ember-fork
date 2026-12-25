---
title: "`mut` or `unbound` got a value that it can't use"
stage: build
messages:
  - text: "You can only pass a path to mut"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "unbound helper cannot be called with multiple params or hash params"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The `@${name}` argument to the <${constructor}> component must be a function"
    package: "ember-source"
    versions: ">=3.27.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The `@type` argument to the <Input> component must be a string"
    package: "ember-source"
    versions: ">=3.26.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      `(mut this.name)` needs a path that can be set. Prefer a method.

      ```diff
      -<Input @enter={{mut this.open false}} />
      +<Input @enter={{this.close}} />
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
        <template>{{mut "name"}}</template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

`mut` makes a function that sets a path. A call such as `(mut (get …))` with a value that is computed has nothing to set.
