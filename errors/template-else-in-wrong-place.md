---
title: "An `{{else}}` is misspelled or in the wrong place"
stage: build
messages:
  - text: "else doesn't match ${block} - ${line}:${column}"
    package: "ember-source"
    versions: ">=2.12.0"
    note: "For `{{#else}}`."
  - text: "${block} doesn't match else - ${line}:${column}"
    package: "ember-source"
    versions: ">=2.12.0"
    note: "For `{{/else}}`."
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'EOF', 'COMMENT', 'CONTENT', 'OPEN_RAW_BLOCK', 'OPEN_BLOCK', 'OPEN_INVERSE', 'OPEN', 'OPEN_UNESCAPED', 'OPEN_PARTIAL', got 'INVERSE'
    package: "ember-source"
    versions: ">=2.12.0 <2.13.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'OPEN_ENDBLOCK', got 'INVERSE'
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'OPEN_ENDBLOCK', got 'OPEN_INVERSE_CHAIN'
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'ID', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'OPEN_BLOCK_PARAMS'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'EOF', 'COMMENT', 'CONTENT', 'OPEN_RAW_BLOCK', 'OPEN_BLOCK', 'OPEN_INVERSE', 'OPEN', 'OPEN_UNESCAPED', 'OPEN_PARTIAL', 'OPEN_PARTIAL_BLOCK', got 'INVERSE'
    package: "ember-source"
    versions: ">=2.13.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'OPEN_SEXPR', 'ID', 'OPEN_ARRAY', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'OPEN_BLOCK_PARAMS'
    package: "ember-source"
    versions: ">=6.8.0"
  - text: "Attempted to resolve a component or helper in a strict mode template, but that value was not in scope: elseif"
    package: "ember-source"
    versions: ">=5.9.0"
    note: "In `.gjs` and `.gts` files. An `.hbs` file compiles, and looks for a helper with the name `elseif`."
fixes:
  - kind: change-code
    steps: |
      ```hbs
      {{#if @a}}
        …
      {{else if @b}}
        …
      {{else}}
        …
      {{/if}}
      ```

      - `{{else}}` has no `#` and no `/`.
      - `{{else if}}` is two words.
      - A block has one `{{else}}`, and it comes last.
      - `{{else}}` belongs inside a block, not before or after it.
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
          {{#if @open}}
            Open
          {{#else}}
            Closed
          {{/if}}
        </template>
    run: pnpm build
related:
  - template-block-not-closed
---

`INVERSE` is `{{else}}` or `{{^}}`, and `OPEN_INVERSE_CHAIN` is `{{else if}}` or another block after `else`.

In a `.gjs` or `.gts` file, count the line from the `<template>` tag and not from the top of the file. The line and column that the build prints at the end are relative to the template too. The type check (`ember-tsc`) prints the position in the file.
