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
fixes:
  - kind: change-code
    steps: |
      Put `as |item|` last, right before the `>`.

      ```diff
      -<List as |item| @items={{@items}}>
      +<List @items={{@items}} as |item|>
      ```

      Only components can have block params, not HTML elements.
---

Block params name what a component yields.
