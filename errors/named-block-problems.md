---
title: "A named block is not valid"
stage: build
messages:
  - text: "Named blocks are not currently available, attempted to use the <${tag}> named block. ${sourceInformation}"
    package: "ember-source"
    versions: ">=3.17.0 <4.4.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'Named blocks are not currently available, attempted to yield to a named block other than "default" or "inverse": {{yield to="${original}"}}. ${sourceInformation}'
    package: "ember-source"
    versions: ">=3.17.0 <4.4.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Invalid named block named detected, you may have created a named block without a name, or you may have began your name with a number. Named blocks must have names that are at least one character long, and begin with a lower case letter"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Unexpected named block at the top-level of a template"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Unexpected named block nested in a normal block"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "<:${value}/> is not a valid named block: named blocks cannot be self-closing"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Unexpected named block inside <:${value}> named block: named blocks cannot contain nested named blocks"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "<:${value}> is not a valid named block, and named blocks must begin with a lowercase letter"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "named block <:${value}> cannot have attributes, arguments, or modifiers"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Unexpected named block <:foo> inside <${value}> HTML element"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Unexpected named blocks inside <${value}> HTML element (${printedNames})"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Unexpected content inside <${name}> component invocation: when using named blocks, the tag cannot contain other content"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Unexpected block params list on <${name}> component invocation: when passing named blocks, the invocation tag cannot take block params"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Component had two named blocks with the same name, `<:${name2}>`. Only one block with a given name may be passed"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Component has both <:else> and <:inverse> block. <:inverse> is an alias for <:else>"
    package: "ember-source"
    versions: ">=3.27.0"
fixes:
  - kind: change-code
    steps: |
      Put named blocks directly inside a component, each once, and all other content in one of them. Block params go on the named block.

      ```hbs
      <Dialog>
        <:title>Delete?</:title>
        <:default as |close|>
          <button type="button" {{on "click" close}}>No</button>
        </:default>
      </Dialog>
      ```
  - kind: install-polyfill
    when: "You are on ember-source 3.24 or older"
    package: "ember-named-blocks-polyfill"
    url: "https://github.com/ember-polyfills/ember-named-blocks-polyfill"
    steps: |
      Named blocks are built in from 3.25 on.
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
        const Panel = <template><section><h2>{{yield to="title"}}</h2>{{yield}}</section></template>;

        <template>
          <Panel><:title/></Panel>
        </template>
    run: pnpm build
---

When a component gets a named block, everything between its tags has to be in one.
