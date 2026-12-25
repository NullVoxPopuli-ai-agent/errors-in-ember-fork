---
title: "A `{{#block}}` is not closed, or closed with another name"
stage: build
messages:
  - text: "${open} doesn't match ${close} - ${line}:${column}"
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'OPEN_INVERSE_CHAIN', 'INVERSE', 'OPEN_ENDBLOCK', got 'EOF'
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'EOF', got 'OPEN_ENDBLOCK'
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE', got 'ID'
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'COMMENT', 'CONTENT', 'OPEN_RAW_BLOCK', 'OPEN_BLOCK', 'OPEN_INVERSE', 'OPEN_INVERSE_CHAIN', 'INVERSE', 'OPEN_ENDBLOCK', 'OPEN', 'OPEN_UNESCAPED', 'OPEN_PARTIAL', 'OPEN_PARTIAL_BLOCK', got 'EOF'
    package: "ember-source"
    note: "When the template ends right after the opening tag of the block."
fixes:
  - kind: change-code
    steps: |
      Close each block with the name that opened it, in the reverse order.

      ```diff
       {{#if @items}}
         {{#each @items as |item|}}
           {{item}}
      -  {{/if}}
      -{{/each}}
      +  {{/each}}
      +{{/if}}
      ```

      | `got` | Usual cause |
      | --- | --- |
      | `'EOF'` | A block has no closing tag, or has `{{if}}` where `{{/if}}` belongs |
      | `'OPEN_ENDBLOCK'` | A closing tag such as `{{/if}}` has no block to close |
      | `'ID'` | The closing tag has arguments, such as `{{/if @open}}`. Or something follows the block params, such as `as \|item\| key="id"` |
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
            <p>Open</p>
          {{/each}}
        </template>
    run: pnpm build
related:
  - template-else-in-wrong-place
  - template-unclosed-element
  - block-params-syntax
---

In `if doesn't match each - 3:5`, `if` is the block that is open, `each` is the closing tag that came, and `3:5` is the line and column where `if` opened.

For `got 'EOF'`, the line is the end of the template and not the line of the open block. If the block is hard to find, take out blocks from the end until the template compiles.

In a `.gjs` or `.gts` file, count the line from the `<template>` tag and not from the top of the file. The line and column that the build prints at the end are relative to the template too. The type check (`ember-tsc`) prints the position in the file.
