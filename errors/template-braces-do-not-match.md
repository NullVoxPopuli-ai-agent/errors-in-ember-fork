---
title: "The braces or parentheses in a template do not match, or a value is missing"
stage: build
messages:
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE', 'OPEN_SEXPR', 'ID', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'CLOSE_UNESCAPED'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'ID', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'CLOSE'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'ID', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'CLOSE'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'OPEN_SEXPR', 'ID', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'CLOSE'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'CLOSE'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE', 'OPEN_SEXPR', 'ID', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'CLOSE_SEXPR'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'ID', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'CLOSE_SEXPR'
    package: "ember-source"
    versions: ">=2.12.0 <3.25.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'ID', got 'CLOSE'
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'EQUALS', got 'SEP'
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'OPEN_SEXPR', 'ID', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'CLOSE_SEXPR'
    package: "ember-source"
    versions: ">=3.25.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE', 'OPEN_SEXPR', 'ID', 'OPEN_ARRAY', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'CLOSE_UNESCAPED'
    package: "ember-source"
    versions: ">=6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'ID', 'OPEN_ARRAY', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'CLOSE'
    package: "ember-source"
    versions: ">=6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'OPEN_SEXPR', 'ID', 'OPEN_ARRAY', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'CLOSE'
    package: "ember-source"
    versions: ">=6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'OPEN_ARRAY', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'CLOSE'
    package: "ember-source"
    versions: ">=6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE', 'OPEN_SEXPR', 'ID', 'OPEN_ARRAY', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'CLOSE_SEXPR'
    package: "ember-source"
    versions: ">=6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'OPEN_SEXPR', 'ID', 'OPEN_ARRAY', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'CLOSE_SEXPR'
    package: "ember-source"
    versions: ">=6.8.0"
fixes:
  - kind: change-code
    steps: |
      Look at what comes after `got`:

      | `got` | Usual cause | Fix |
      | --- | --- | --- |
      | `'CLOSE_UNESCAPED'` | `{{@name}}}` | `{{@name}}` |
      | `'CLOSE'` | `{{{@html}}` | `{{{@html}}}` |
      | `'CLOSE'` | `{{}}`, or `{{format size=}}` | add the value |
      | `'CLOSE'` | `{{format (now}}` | `{{format (now)}}` |
      | `'CLOSE_SEXPR'` | `{{format (now))}}`, or `()` | remove the extra parenthesis |
      | `'CLOSE_SEXPR'` | `{{on "click" () => this.save()}}` | `{{on "click" this.save}}` |
      | `'SEP'` | `{{format size=1 this.name}}` | `{{format this.name size=1}}` |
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
          <p>{{{@name}}</p>
        </template>
    run: pnpm build
related:
  - template-javascript-syntax
  - template-block-not-closed
---

`CLOSE` is `}}`, `CLOSE_UNESCAPED` is `}}}`, `CLOSE_SEXPR` is `)` and `SEP` is `.` or `/`.

A template can't contain a function. Write the function in the class or the module, and pass it by name. To give it arguments, use `{{fn this.save @item}}`.

In a `.gjs` or `.gts` file, count the line from the `<template>` tag and not from the top of the file. The line and column that the build prints at the end are relative to the template too. The type check (`ember-tsc`) prints the position in the file.
