---
title: "A name is used without an import, or only its type is imported"
stage: runtime
messages:
  - text: "Component is not defined"
    package: "@babel/plugin-transform-typescript"
    note: "A `ReferenceError` from the browser. For `import type Component`."
  - text: "tracked is not defined"
    package: "@glimmer/tracking"
    note: "A `ReferenceError` from the browser."
  - text: "action is not defined"
    package: "ember-source"
    note: "A `ReferenceError` from the browser."
  - text: "service is not defined"
    package: "ember-source"
    note: "A `ReferenceError` from the browser."
  - text: "hbs is not defined"
    package: "ember-cli-htmlbars"
    note: "A `ReferenceError` from the browser."
fixes:
  - kind: change-code
    steps: |
      Import the name as a value.

      ```diff
      -import type Component from "@glimmer/component";
      +import Component from "@glimmer/component";
      ```

      | Name | Import |
      | --- | --- |
      | `Component` | `import Component from "@glimmer/component";` |
      | `tracked` | `import { tracked } from "@glimmer/tracking";` |
      | `action` | `import { action } from "@ember/object";` |
      | `service` | `import { service } from "@ember/service";` |
      | `hbs` | `import { hbs } from "ember-cli-htmlbars";` |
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
        import Component from '@glimmer/component';

        export default class Demo extends Component {
          @tracked count = 0;

          <template>{{this.count}}</template>
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - strict-template-value-not-in-scope
---

The build removes `import type`, so the name does not exist when the code runs. The build does not check names in JavaScript, and the page fails when it loads the file. ESLint reports a missing import with `no-undef`, and the type check reports `import type`.
