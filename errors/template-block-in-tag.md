---
title: "A block or a comment is inside a tag"
stage: build
messages:
  - text: "A block may only be used inside an HTML element or another block."
    package: "ember-source"
    versions: ">=2.11.0"
  - text: 'Using a Handlebars comment when in the `${state}` state is not supported: "${value}" on line ${line}:${column}'
    package: "ember-source"
    versions: ">=2.11.0 <3.25.0"
  - text: "Using a Handlebars comment when in the `${state}` state is not supported"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Using a Handlebars mustache when in the `${state}` state is not supported"
    package: "ember-source"
    versions: ">=7.5.0"
  - text: "Cannot use mustaches in an elements tagname: `${path}` at L${line}:C${column}"
    package: "ember-source"
    versions: ">=3.3.0 <3.25.0"
  - text: "Cannot use mustaches in an elements tagname"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "An unquoted attribute value must be a string or a mustache, preceeded by whitespace or a '=' character, and followed by whitespace, a '>' character, or '/>' (on line ${line})"
    package: "ember-source"
    versions: ">=2.11.0 <3.25.0"
  - text: "An unquoted attribute value must be a string or a mustache, preceded by whitespace or a '=' character, and followed by whitespace, a '>' character, or '/>'"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "A block may only be used inside an HTML element or another block."
    package: "ember-cli-htmlbars"
    versions: ">=0.1.0 <0.2.5"
fixes:
  - kind: change-code
    steps: |
      Use the inline `if` for an attribute.

      ```diff
      -<div {{#if @open}}class="open"{{/if}}>
      +<div class={{if @open "open"}}>
      ```

      For a tag name that changes, use the `(element)` helper: `{{#let (element @tag) as |Tag|}}<Tag />{{/let}}`. It is built in from ember-source 7.1 on, and `ember-element-helper` has it for older versions.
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
        <template><div {{#if @wide}}class="wide"{{/if}}></div></template>
    run: pnpm build
---

Glimmer builds real elements and not strings, so a block can't produce half of a tag.
