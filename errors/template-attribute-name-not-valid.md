---
title: "A quote, a `<` or an `=` is in the wrong place in a tag"
stage: build
messages:
  - text: "Syntax error at line ${line} col ${column}: ${character} is not a valid character within attribute names"
    package: "ember-source"
    versions: ">=2.13.0 <3.25.0"
  - text: "${character} is not a valid character within attribute names"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Syntax error at line ${line} col ${column}: attribute name cannot start with equals sign"
    package: "ember-source"
    versions: ">=2.13.0 <3.25.0"
  - text: "attribute name cannot start with equals sign"
    package: "ember-source"
    versions: ">=3.25.0"
fixes:
  - kind: change-code
    steps: |
      | Character | Usual cause | Fix |
      | --- | --- | --- |
      | `"` | A quote is missing earlier, such as `<p class="a><b id="c">` | Close the first quote |
      | `"` | There is one quote too many, such as `class="a""` | Remove it |
      | `<` | A tag has no `>`, such as `<p class="a" <b>` | Add the `>` |
      | `<` | A `<` in text, such as `a < b` | Write `&lt;` |
      | `<` | An HTML comment inside a tag | Move it out, or write `{{! comment }}` |
      | `=` | A name with a mustache, such as `data-{{@key}}="a"` | Write the whole name, or set it with a modifier |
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
          <p class="note"">Hello</p>
        </template>
    run: pnpm build
related:
  - template-unclosed-element
  - template-block-in-tag
---

The parser is inside a tag and reads an attribute name, so the mistake is often some lines earlier than the position in the message.

A quote or a tag that is never closed does not always give this error. When no other quote or tag follows, the element is dropped without a message.

In a `.gjs` or `.gts` file, count the line from the `<template>` tag and not from the top of the file. The line and column that the build prints at the end are relative to the template too. The type check (`ember-tsc`) prints the position in the file.
