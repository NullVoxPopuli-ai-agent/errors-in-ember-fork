---
title: "The `as |name|` part of a block is not valid"
stage: build
messages:
  - text: "Invalid block parameters syntax: '${paramsString}'"
    package: "ember-source"
    versions: ">=2.11.0 <3.25.0"
  - text: "Invalid block parameters syntax, '${paramsString}'"
    package: "ember-source"
    versions: ">=3.25.0 <5.9.0"
  - text: "Invalid block parameters syntax: block parameters must be preceded by the `as` keyword"
    package: "ember-source"
    versions: ">=5.9.0"
  - text: 'Invalid block parameters syntax: expecting at least one space character between "as" and "|"'
    package: "ember-source"
    versions: ">=5.9.0"
  - text: "Invalid block parameters syntax: mustaches cannot be used inside parameters list"
    package: "ember-source"
    versions: ">=5.9.0"
  - text: 'Invalid block parameters syntax: expecting the tag to be closed with ">" or "/>" after parameters list'
    package: "ember-source"
    versions: ">=5.9.0"
  - text: "Invalid block parameters syntax: empty parameters list, expecting at least one identifier"
    package: "ember-source"
    versions: ">=5.9.0"
  - text: 'Invalid block parameters syntax: incomplete parameters list, expecting "|" but the tag was closed prematurely'
    package: "ember-source"
    versions: ">=5.9.0"
  - text: "Invalid block parameters syntax: invalid identifier name `${stateName}`"
    package: "ember-source"
    versions: ">=5.9.0"
  - text: 'Invalid block parameters syntax: expecting "|" but the tag was closed prematurely'
    package: "ember-source"
    versions: ">=5.9.0"
  - text: "Invalid block parameters syntax: modifiers cannot follow parameters list"
    package: "ember-source"
    versions: ">=5.9.0"
  - text: "Unexpected block params in <${name}>: simple elements cannot have block params"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Cannot use zero block parameters: '${params}'"
    package: "ember-source"
    versions: ">=2.12.0 <3.25.0"
  - text: "Cannot use zero block parameters"
    package: "ember-source"
    versions: ">=3.25.0 <5.9.0"
  - text: "Invalid identifier for block parameters: '${name}' in '${params}'"
    package: "ember-source"
    versions: ">=2.12.0 <3.25.0"
  - text: "Invalid identifier for block parameters, '${name}'"
    package: "ember-source"
    versions: ">=3.25.0 <5.9.0"
  - text: "Block parameters must be preceded by the `as` keyword, detected block parameters without `as`"
    package: "ember-source"
    versions: ">=3.25.0 <5.9.0"
  - text: "Compile Error: <${name}> is not a component and doesn't support block parameters"
    package: "ember-source"
    versions: ">=2.15.0 <3.25.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'ID', 'CLOSE_BLOCK_PARAMS', got 'CLOSE'
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'ID', got 'CLOSE_BLOCK_PARAMS'
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'ID', 'CLOSE_BLOCK_PARAMS', got 'SEP'
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'ID', got 'DATA'
    package: "ember-source"
    versions: ">=2.12.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_RAW_BLOCK', 'CLOSE', 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'EQUALS', 'OPEN_BLOCK_PARAMS', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', 'SEP', got 'CLOSE_BLOCK_PARAMS'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE', 'OPEN_SEXPR', 'ID', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'OPEN_BLOCK_PARAMS'
    package: "ember-source"
    versions: ">=2.12.0 <6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE_RAW_BLOCK', 'CLOSE', 'CLOSE_UNESCAPED', 'OPEN_SEXPR', 'CLOSE_SEXPR', 'ID', 'EQUALS', 'OPEN_ARRAY', 'OPEN_BLOCK_PARAMS', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', 'SEP', 'PRIVATE_SEP', got 'CLOSE_BLOCK_PARAMS'
    package: "ember-source"
    versions: ">=6.8.0"
  - text: |-
      Parse error on line ${line}:
      ${code}
      ${pointer}^
      Expecting 'CLOSE', 'OPEN_SEXPR', 'ID', 'OPEN_ARRAY', 'STRING', 'NUMBER', 'BOOLEAN', 'UNDEFINED', 'NULL', 'DATA', got 'OPEN_BLOCK_PARAMS'
    package: "ember-source"
    versions: ">=6.8.0"
fixes:
  - kind: change-code
    steps: |
      Put `as |item|` last, right before the `>`.

      ```diff
      -<List as |item| @items={{@items}}>
      +<List @items={{@items}} as |item|>

      -{{#each @items as |item| key="id"}}
      +{{#each @items key="id" as |item|}}
      ```

      - Only components and blocks can have block params, not HTML elements or modifiers.
      - Put a space between the names, and no comma: `as |item index|`. From ember-source 5.6 on, a component accepts a comma, but a block such as `{{#each}}` does not.
      - A name can't have a dot, an `@` or braces. For `as |{ name }|`, write `as |item|` and use `item.name`.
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
        const List = <template>{{yield @items}}</template>;

        <template>
          <List as |item| @items={{@items}}>{{item}}</List>
        </template>
    run: pnpm build
---

Block params name what a component yields.
