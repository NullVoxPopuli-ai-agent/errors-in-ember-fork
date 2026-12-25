---
title: "An operator in a template is looked up as if it were a name"
stage: build
messages:
  - text: "Attempted to resolve a value in a strict mode template, but that value was not in scope: ?"
    package: "ember-source"
    versions: ">=5.9.0"
    note: 'For `{{@a ? "b" : "c"}}`.'
  - text: "Attempted to resolve a value in a strict mode template, but that value was not in scope: ??"
    package: "ember-source"
    versions: ">=5.9.0"
    note: 'For `{{@a ?? "b"}}`.'
  - text: "Attempted to resolve a value in a strict mode template, but that value was not in scope: -"
    package: "ember-source"
    versions: ">=5.9.0"
    note: "For `{{@a - 1}}`."
  - text: "Attempted to resolve a value in a strict mode template, but that value was not in scope: as"
    package: "ember-source"
    versions: ">=5.9.0"
    note: "For `{{format (@a as string)}}`."
  - text: "Attempted to resolve a component or helper in a strict mode template, but that value was not in scope: typeof"
    package: "ember-source"
    versions: ">=5.9.0"
  - text: "Attempted to resolve a component or helper in a strict mode template, but that value was not in scope: await"
    package: "ember-source"
    versions: ">=5.9.0"
  - text: "Attempted to resolve a component or helper in a strict mode template, but that value was not in scope: new"
    package: "ember-source"
    versions: ">=5.9.0"
fixes:
  - kind: change-code
    steps: |
      | Instead of | Write |
      | --- | --- |
      | `{{@a ? "b" : "c"}}` | `{{if @a "b" "c"}}` |
      | `{{@a ?? "b"}}` | `{{or @a "b"}}`, which also replaces `0` and `""`, or a getter |
      | `{{@a - 1}}`, `{{typeof @a}}`, `{{new Date}}` | a getter or a function in the module |
      | `{{format (@a as string)}}` | `{{format @a}}`, with the type in the signature |
      | `{{await @promise}}` | `getPromiseState` from `reactiveweb/get-promise-state`, or load it in a route |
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
        <template>
          <p>{{@open ? "Open" : "Closed"}}</p>
        </template>
    run: pnpm build
related:
  - template-javascript-syntax
  - strict-template-value-not-in-scope
---

Handlebars allows almost any character in a name, so `?`, `??` and `-` are names to it. In a `.gjs` or `.gts` file, the build then fails because nothing with that name is imported.

An `.hbs` file compiles with no message. The operator is passed as an argument with no value, and the page shows the wrong thing.
