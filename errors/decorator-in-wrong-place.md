---
title: "A decorator is in a place where it can not be"
stage: build
messages:
  - text: "Decorators must be attached to a class element. (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.14.0"
  - text: "Decorators must be attached to a class element (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.9.0 <7.14.0"
  - text: "You have trailing decorators with no method (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.0.0 <7.9.0"
  - text: "Decorators must not be followed by a semicolon. (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.14.0"
  - text: "Decorators must not be followed by a semicolon (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.0.0 <7.14.0"
  - text: "Leading decorators must be attached to a class declaration. (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.14.0"
  - text: "Leading decorators must be attached to a class declaration (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.0.0 <7.14.0"
  - text: "Decorators can't be used with a constructor. Did you mean '@dec class { ... }'? (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.7.0"
  - text: "You can't attach decorators to a class constructor (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.0.0 <7.7.0"
  - text: "[PARSE_ERROR] Decorators are not valid here."
    package: "vite"
    note: "For a decorator on a parameter, from `vite build`. Seen in 8.4.6."
  - text: "Initializers are not allowed in ambient contexts. (${line}:${column})"
    package: "@babel/parser"
    versions: ">=7.12.0"
    note: "For `@service declare router: RouterService = …`."
fixes:
  - kind: change-code
    steps: |
      A decorator goes right before a field or a method of a class, and before its other keywords.

      | Instead of | Write |
      | --- | --- |
      | `@tracked;` | `@tracked count = 0;` |
      | `@tracked const count = 0;` | `@tracked count = 0;` |
      | `static @tracked count = 0;` | `@tracked static count = 0;` |
      | `async @action save() {}` | `@action async save() {}` |
      | `declare @service router: RouterService;` | `@service declare router: RouterService;` |
      | `constructor(@service router) {}` | `@service router;` as a field |
      | `@action function save() {}` | `function save() {}` |

      The second to fifth rows give `Unexpected token` inside a class.
  - kind: change-code
    when: "You want a tracked value outside of a class"
    steps: |
      Put it in a class, and make one object of it.

      ```js
      class State {
        @tracked count = 0;
      }

      export const state = new State();
      ```
reproductions:
  - packages:
      ember-source: "7.5.0"
      "@babel/core": "8.1.9"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
      pnpm add -D @babel/core@8.1.9
    files:
      app/templates/application.gjs: |
        import Demo from '../components/demo';

        <template><Demo /></template>
      app/components/demo.js: |
        import Component from '@glimmer/component';
        import { tracked } from '@glimmer/tracking';

        export default class Demo extends Component {
          @tracked
        }
    run: pnpm build
related:
  - decorators-private-field
  - tracked-decorator-misuse
  - action-decorator-misuse
---

Ember's decorators work on the fields and methods of classes. They do nothing for functions, variables and parameters, and Babel stops at most of these. A plain function needs no `@action`, because it does not use `this`.
