---
title: "A `.gjs` or `.gts` file has a syntax error"
stage: build
messages:
  - text: "Parse Error at ${file}:${line}:${column}: ${line}:${column}"
    package: "content-tag"
    versions: ">=1.0.0"
  - text: "Something went wrong"
    package: "content-tag"
    versions: "<1.0.0"
  - text: "× Unexpected eof"
    package: "content-tag"
    versions: ">=1.0.0"
  - text: "× Unterminated regexp literal"
    package: "content-tag"
    versions: ">=1.0.0"
  - text: "× Expression expected"
    package: "content-tag"
    versions: ">=1.0.0"
    note: "From 4.2.0 on, this often replaces `Unterminated regexp literal`."
  - text: "× Expected '>', got '${word}'"
    package: "content-tag"
    versions: ">=1.0.0"
  - text: "× Expected '{', got '<template>'"
    package: "content-tag"
    versions: ">=1.0.0"
  - text: "× Expected ';', '}' or <eof>"
    package: "content-tag"
    versions: ">=1.0.0"
  - text: "× Unexpected token `<template>`. Expected identifier, string literal, numeric literal or [ for the computed key"
    package: "content-tag"
    versions: ">=1.0.0"
  - text: "× Unexpected token `${token}`. Expected identifier, string literal, numeric literal or [ for the computed key"
    package: "content-tag"
    versions: ">=1.0.0"
  - text: "× Unexpected token `${token}`. Expected * for generator, private key, identifier or async"
    package: "content-tag"
    versions: ">=1.0.0"
  - text: "error TS0: Unexpected eof"
    package: "@glint/ember-tsc"
  - text: "error TS0: Expected '>', got 'ident'"
    package: "@glint/ember-tsc"
fixes:
  - kind: change-code
    when: "The message only has a position"
    steps: |
      Run ESLint on the file. It prints the reason and the line, which Vite and ember-cli leave out.

      ```sh
      pnpm eslint app/components/the-file.gjs
      ```

      ESLint needs `ember-eslint-parser` for this, which new apps have.
  - kind: change-code
    steps: |
      | Reason | Usual cause |
      | --- | --- |
      | `Unexpected eof` | `<template>` has no `</template>`, or a `}` is missing |
      | `Unterminated regexp literal`, `Expression expected` | A closing tag with nothing to close: `<div>` outside of `<template>` as in JSX, two `</template>`, `<Template>` with a capital letter, or a space as in `</template >` |
      | `Expected '>', got …` | `<template>` has an attribute. It can't have any |
      | `Expected '{', got '<template>'` | `export <template>`. Write `export const Card = <template>…</template>;` or only `<template>…</template>` |
      | ``Unexpected token `<template>` `` | `<template>` is in an object literal, or after `static` or a decorator |
      | ``Unexpected token `,` ``, or another token | A `,`, `let` or `const` in a class body |
reproductions:
  - title: From Vite, with only a position
    packages:
      ember-source: "7.5.0"
      content-tag: "4.3.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      echo 'overrides: { content-tag: 4.3.0 }' > pnpm-workspace.yaml
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        <template>
          <p>Hello</p>
    run: pnpm build
  - title: From ESLint, with the reason
    packages:
      content-tag: "4.3.0"
      ember-eslint: "1.2.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --layers eslint-bundled --confirm yes --write yes
      cd repro
      echo 'overrides: { content-tag: 4.3.0 }' > pnpm-workspace.yaml
      pnpm install
      pnpm add -D ember-eslint@1.2.0
    files:
      app/templates/application.gjs: |
        <template>
          <p>Hello</p>
    run: pnpm eslint app/templates/application.gjs
related:
  - template-tag-in-js-or-ts-file
  - class-and-object-syntax
  - multiple-default-exports
---

`content-tag` turns `<template>` into JavaScript before Babel sees the file. It parses the whole file for that, so it also reports mistakes that have nothing to do with the template.

The error object has the reason and a piece of the code, but most tools print only its short message. That is why the position shows up twice and the reason is missing.

In content-tag older than 4.2, a class with a missing `}` passes this step. Babel then reports it.
