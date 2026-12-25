---
title: "A `{{!-- comment` in a template is not closed"
stage: build
messages:
  - text: |-
      Lexical error on line ${line}. Unrecognized text.
      ${code}
      ${pointer}^
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CONTENT', got '1'
    package: "ember-source"
    versions: ">=2.12.0 <3.17.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CONTENT', 'END_RAW_BLOCK', got '1'
    package: "ember-source"
    versions: ">=3.17.0"
fixes:
  - kind: change-code
    steps: |
      End a comment that starts with `{{!--` with `--}}`.

      ```diff
      -{{!-- Shown to admins only }}
      +{{!-- Shown to admins only --}}
      ```

      If there is no comment, look for four braces, such as `{{{{name}}}}`. Write `{{name}}`.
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
          {{!-- A comment }}
          <p>Hello</p>
        </template>
    run: pnpm build
---

A comment that starts with `{{!--` can contain `}}`, so only `--}}` ends it. The parser reads to the end of the template to find it, and then fails at the place where the comment starts.

The message shows the start of the comment twice, such as `{{!-{{!--`. That is a fault in the message and not in your template.

A comment can't contain another comment. The first `--}}` ends it, and the rest shows up on the page.
