---
title: "The `key` of `{{#each}}` is not valid"
stage: runtime
messages:
  - text: "invalid keypath: '${keyForPath}'"
    package: "ember-source"
    versions: ">=3.17.0 <3.17.3"
  - text: "invalid keypath: '${path}', valid keys: @index, @identity, or a path"
    package: "ember-source"
    versions: ">=3.17.3"
fixes:
  - kind: change-code
    steps: |
      Use the name of a property, `@index` or `@identity`.

      ```hbs
      {{#each @rows key="id" as |row|}}
      ```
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
        const people = [{ name: "Ada" }];

        <template>
          {{#each people key="@name" as |person|}}
            {{person.name}}
          {{/each}}
        </template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

`key` tells Ember which item is which when the list changes.
