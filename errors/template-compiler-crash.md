---
title: "The template compiler crashes and does not name the mistake"
stage: build
messages:
  - text: "Cannot read properties of undefined (reading 'charAt')"
    package: "ember-source"
    versions: ">=2.12.0 <5.6.0"
    note: "`<Card as>`"
  - text: "Expected value to be present"
    package: "ember-source"
    versions: ">=5.6.0 <5.9.0"
    note: "`<Card as>`"
  - text: "Cannot read properties of undefined (reading 'type')"
    package: "ember-source"
    versions: ">=3.17.0"
    note: "`{{#each}}` with no list. In development builds, only up to 4.2."
  - text: "has firstParam"
    package: "ember-source"
    versions: ">=4.3.0"
    note: "`{{#each}}` with no list, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Cannot read properties of undefined (reading 'type')"
    package: "ember-source"
    versions: ">=3.25.0 <4.5.0"
    note: '`{{format ("text")}}`'
  - text: "Cannot read properties of undefined (reading '0')"
    package: "ember-source"
    versions: ">=2.15.0 <3.25.0"
    note: '`{{format ("text")}}`'
  - text: "Cannot read properties of undefined (reading 'blockParams')"
    package: "ember-source"
    versions: ">=2.15.0 <3.25.0 || >=5.9.0 <7.5.0"
    note: "`{{^if @open}}`"
  - text: "Cannot read properties of undefined (reading 'loc')"
    package: "ember-source"
    versions: ">=3.25.0 <5.9.0"
    note: "`{{^if @open}}`"
  - text: "value.indexOf is not a function"
    package: "ember-source"
    versions: ">=6.8.0 <7.5.0"
    note: "`{{(user).name}}`"
  - text: "expected start tag"
    package: "ember-source"
    versions: ">=2.15.0 <3.1.0 || >=5.6.0 <6.4.0"
    note: "`</div {{…}}>`"
  - text: "Cannot read properties of undefined (reading 'push')"
    package: "ember-source"
    versions: ">=6.4.0 <7.5.0"
    note: "`</div {{…}}>`"
  - text: "You called builders.var() with 'this'. Call builders.this instead"
    package: "ember-source"
    versions: ">=5.9.0 <6.4.0"
    note: "`as |this|`"
fixes:
  - kind: change-code
    steps: |
      The build names the file, but not the line. Search it for these:

      | Search for | Write |
      | --- | --- |
      | `<Card as>` | `<Card as \|card\|>`, or remove `as` |
      | `{{#each}}` | `{{#each @items as \|item\|}}` |
      | `{{format ("text")}}` | `{{format "text"}}` |
      | `{{^if @open}}…{{/if}}` | `{{#unless @open}}…{{/unless}}` |
      | `{{(user).name}}` | `{{get (user) "name"}}` |
      | `</div {{…}}>` | `</div>` |
      | `as \|this\|` | `as \|item\|` |
  - kind: upgrade-addon
    when: "The mistake is hard to find"
    package: "ember-source"
    version: "^7.5.0"
    steps: |
      ember-source 7.5 gives a real message with a line for most of these. You can also compile the template with it in another app.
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
          {{#each as |item|}}
            {{item}}
          {{/each}}
        </template>
    run: pnpm build
related:
  - unsupported-handlebars-syntax
  - invalid-path-in-template
  - block-params-syntax
---

These are faults in the compiler: it reads the template as if the mistake could not happen. The text says nothing about your template, and newer versions replaced most of them with real messages.

Old Node versions word it as `Cannot read property 'type' of undefined`.
