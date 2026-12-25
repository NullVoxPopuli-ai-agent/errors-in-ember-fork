---
title: "Two components on the page have the same id"
stage: runtime
messages:
  - text: "Attempted to register a view with an id already in use: ${id}"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Use `{{unique-id}}` for an id that a label or an ARIA attribute needs.

      ```hbs
      {{#let (unique-id) as |id|}}
        <label for={{id}}>Name</label>
        <input id={{id}} />
      {{/let}}
      ```

      `unique-id` is built in from ember-source 4.4 on.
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
        import Component from "@ember/component";

        class Panel extends Component {
          elementId = "panel";
        }

        <template>
          <Panel />
          <Panel />
        </template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

A classic component registers its element id, and an id can be on a page only once. The usual cause is an `elementId` that is written in a component that renders twice.
