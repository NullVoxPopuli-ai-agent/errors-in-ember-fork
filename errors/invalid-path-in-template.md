---
title: "A path in a template is not valid"
stage: build
messages:
  - text: "Attempted to parse a path expression, but it was not valid. Paths beginning with @ must start with a-z."
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Attempted to parse a path expression, but it was not valid. Paths must start with a-z or A-Z."
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Invalid invocation of a literal value (`${value}`)"
    package: "ember-source"
    versions: ">=5.9.0"
  - text: "Invalid invocation of a interpolated string"
    package: "ember-source"
    versions: ">=5.9.0"
  - text: '${type} "${value}" cannot be called as a sub-expression, replace (${value}) with ${value}'
    package: "ember-source"
    versions: ">=4.5.0"
  - text: "Unexpected literal `${value}`"
    package: "ember-source"
    versions: ">=5.9.0"
fixes:
  - kind: change-code
    steps: |
      A path starts with a letter, `this.` or `@`. Do not put a value in parentheses.

      ```diff
      -{{if (true) "yes"}}
      +{{if true "yes"}}
      ```

      To read a key with other characters, use `{{get @data "my-key"}}`.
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
          <p>{{#if ("open")}}Open{{/if}}</p>
        </template>
    run: pnpm build
---

Parentheses call a helper, and a string or a number is not a helper.
