---
title: "Ember found a file but could not make a component, service or helper from it"
stage: runtime
messages:
  - text: "Failed to create an instance of '${fullName}'. Most likely an improperly defined class or an invalid module export."
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "Failed to render the ${name} route, expected `template:${name}` to resolve into a component or a `TemplateFactory`, got: ${label}. Most likely an improperly defined class or an invalid module export."
    package: "ember-source"
    versions: ">=6.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Expected `template:application` in the `${name}` engine to resolve into a component or a `TemplateFactory`, got: ${label}. Most likely an improperly defined class or an invalid module export."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "missing component class ${name}"
    package: "ember-source"
    versions: ">=3.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    when: "The file is in your app"
    steps: |
      Check the `export default` of the file that the message names. It must be the class, not an instance and not a plain object.

      ```js
      export default class CartService extends Service {}
      ```

      For a route, the message is about `app/templates/<route>`. A `.gjs` template also needs its `<template>` as the default export.
  - kind: change-code
    when: "The file is right"
    steps: |
      Look for a circular import. If two files import each other, one of them sees `undefined` while it loads. Move the shared part to a third file.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/services/cart.js: |
        export default {};
      app/templates/application.gjs: |
        import Component from "@glimmer/component";
        import { service } from "@ember/service";

        export default class Application extends Component {
          @service cart;

          <template>{{this.cart.total}}</template>
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - resolver-export-default-missing
---

Ember looks up an object by its file name, and then creates it. The file exists here, but its default export is not something that Ember can create.
