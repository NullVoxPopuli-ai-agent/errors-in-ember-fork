---
title: "A template has JavaScript syntax or an unexpected character inside `{{ }}`"
stage: build
messages:
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'ID', got 'INVALID'
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_RAW_BLOCK', 'CLOSE', 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'OPEN_BLOCK_PARAMS', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', 'SEP', got 'INVALID'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'ID', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'INVALID'
    package: "ember-source"
    versions: ">=2.12.0 <3.25.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_RAW_BLOCK', 'CLOSE', 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'OPEN_BLOCK_PARAMS', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', 'SEP', got 'CLOSE_BLOCK_PARAMS'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_RAW_BLOCK', 'CLOSE', 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'OPEN_BLOCK_PARAMS', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', 'SEP', got 'EQUALS'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_RAW_BLOCK', 'CLOSE', 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'OPEN_BLOCK_PARAMS', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'EQUALS'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_RAW_BLOCK', 'CLOSE', 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'OPEN_BLOCK_PARAMS', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', 'SEP', got 'OPEN'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'ID', got 'NUMBER'
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'ID', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'SEP'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'ID', got 'SEP'
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'OPEN_SEXPR', 'ID', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'INVALID'
    package: "ember-source"
    versions: ">=3.25.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'OPEN_SEXPR', 'ID', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'SEP'
    package: "ember-source"
    versions: ">=3.25.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_RAW_BLOCK', 'CLOSE', 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'OPEN_ARRAY', 'CLOSE_ARRAY', 'OPEN_BLOCK_PARAMS', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', 'SEP', 'PRIVATE_SEP', got 'INVALID'
    package: "ember-source"
    versions: ">=6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_RAW_BLOCK', 'CLOSE', 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'EQUALS', 'OPEN_ARRAY', 'OPEN_BLOCK_PARAMS', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', 'SEP', 'PRIVATE_SEP', got 'INVALID'
    package: "ember-source"
    versions: ">=6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'OPEN_SEXPR', 'ID', 'OPEN_ARRAY', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'INVALID'
    package: "ember-source"
    versions: ">=6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_RAW_BLOCK', 'CLOSE', 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'OPEN_ARRAY', 'CLOSE_ARRAY', 'OPEN_BLOCK_PARAMS', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', 'SEP', 'PRIVATE_SEP', got 'CLOSE_BLOCK_PARAMS'
    package: "ember-source"
    versions: ">=6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_RAW_BLOCK', 'CLOSE', 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'OPEN_ARRAY', 'CLOSE_ARRAY', 'OPEN_BLOCK_PARAMS', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', 'SEP', 'PRIVATE_SEP', got 'EQUALS'
    package: "ember-source"
    versions: ">=6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_RAW_BLOCK', 'CLOSE', 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'OPEN_ARRAY', 'CLOSE_ARRAY', 'OPEN_BLOCK_PARAMS', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'EQUALS'
    package: "ember-source"
    versions: ">=6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_RAW_BLOCK', 'CLOSE', 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'EQUALS', 'OPEN_ARRAY', 'OPEN_BLOCK_PARAMS', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', 'SEP', 'PRIVATE_SEP', got 'OPEN'
    package: "ember-source"
    versions: ">=6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'OPEN_SEXPR', 'ID', 'OPEN_ARRAY', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'SEP'
    package: "ember-source"
    versions: ">=6.8.0"
fixes:
  - kind: change-code
    steps: |
      The `^` in the message points at the end of the last part that the parser understood. The mistake is right after it.

      | Instead of | Write |
      | --- | --- |
      | `{{this.name}` or `{{this.name` | `{{this.name}}` |
      | `{{this.format(@date)}}` | `{{this.format @date}}` |
      | `{{if !@open "a"}}` | `{{if (not @open) "a"}}` |
      | `{{if @a && @b "x"}}` | `{{if (and @a @b) "x"}}` |
      | `{{@a \|\| "x"}}` | `{{or @a "x"}}` |
      | `{{@a === @b}}` | `{{eq @a @b}}` |
      | `{{if @a > 1 "x"}}` | `{{if (gt @a 1) "x"}}` |
      | `{{@a + @b}}` | a getter in the class |
      | `{{@items[0]}}`, `{{@items.0}}` | `{{get @items "0"}}` |
      | `{{@user["first-name"]}}` | `{{get @user "first-name"}}` |
      | `@options={{ {a: 1} }}` | `@options={{hash a=1}}` |
      | `{{format @a, @b}}` | `{{format @a @b}}` |
      | `{{format "size"=1}}`, `{{format @size=1}}` | `{{format size=1}}` |
      | `{{format {{@a}}}}` | `{{format (now)}}` for a helper, `{{format @a}}` for a value |
      | `{{format "a}}` | `{{format "a"}}` |
      | `{{.name}}` | `{{this.name}}` |
      | `{{#/if}}` | `{{/if}}` |
  - kind: change-code
    when: "`eq`, `not`, `and`, `or` or `gt` is not defined"
    steps: |
      They are built in from ember-source 7.1 on. For older versions, install `ember-truth-helpers`. In a `.gjs` or `.gts` file, also import them from it.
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
          {{#if @open && @ready}}
            <p>Hello</p>
          {{/if}}
        </template>
    run: pnpm build
related:
  - template-braces-do-not-match
  - block-params-syntax
  - unsupported-handlebars-syntax
  - template-expression-reads-as-a-name
---

Inside `{{ }}` there is one path or one call, with its arguments separated by spaces. There are no operators, no calls with `()` after the name, and no object literals.

`got 'INVALID'` means a character that has no meaning there. The long list after `Expecting` names what the parser accepts, and you can ignore it.

In a `.gjs` or `.gts` file, count the line from the `<template>` tag and not from the top of the file. The line and column that the build prints at the end are relative to the template too. The type check (`ember-tsc`) prints the position in the file.
