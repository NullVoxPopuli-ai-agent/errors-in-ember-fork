---
title: "A component name was built at runtime"
stage: runtime
messages:
  - text: "Attempted to resolve a dynamic component with a string definition, `${value}` in a strict mode template. In strict mode, using strings to resolve component definitions is prohibited. You can instead import the component definition and use it directly."
    package: "ember-source"
    versions: ">=3.25.0"
  - text: 'Passing a dynamic string to the `(${type})` keyword is disallowed. (You specified `(${type} ${original})` and `${original}` evaluated into "${nameOrValue}".) This ensures we can statically analyze the template and determine which ${type}s are used. If the ${type} name is always the same, use a string literal instead, i.e. `(${type} "${nameOrValue}")`. Otherwise, import the ${type}s into JavaScript and pass them to the ${type} keyword. See https://github.com/emberjs/rfcs/blob/master/text/0496-handlebars-strict-mode.md#4-no-dynamic-resolution for details. ${loc}'
    package: "ember-source"
    versions: ">=3.27.0 <4.4.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'Passing a dynamic string to the `(${type})` keyword is disallowed. (You specified `(${type} ${original})` and `${original}` evaluated into "${nameOrValue}".) This ensures we can statically analyze the template and determine which ${type}s are used. If the ${type} name is always the same, use a string literal instead, i.e. `(${type} "${nameOrValue}")`. Otherwise, import the ${type}s into JavaScript and pass them directly. See https://github.com/emberjs/rfcs/blob/master/text/0496-handlebars-strict-mode.md#4-no-dynamic-resolution for details. ${loc}'
    package: "ember-source"
    versions: ">=4.4.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Could not find component `<TextArea />` (did you mean `<Textarea />`?)"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Unsafe dynamic component"
    package: "@embroider/compat"
    versions: ">=0.30.0"
  - text: "Unsafe dynamic modifier"
    package: "@embroider/compat"
    versions: ">=1.4.0"
  - text: "Unsafe dynamic helper"
    package: "@embroider/compat"
    versions: ">=1.3.0 <3.0.0"
fixes:
  - kind: change-code
    steps: |
      Import the components, and choose between them.

      ```gjs
      import Circle from "./circle.gjs";
      import Square from "./square.gjs";

      const shapes = { circle: Circle, square: Square };
      const shapeFor = (name) => shapes[name];

      <template>
        {{#let (shapeFor @name) as |Shape|}}
          <Shape />
        {{/let}}
      </template>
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
        import Component from "@glimmer/component";

        export default class Application extends Component {
          panel = "my-panel";

          <template>{{component this.panel}}</template>
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

`{{component this.name}}` looks a component up by a name that only exists at runtime. The build can't know which files that needs, so strict templates and Embroider do not allow it.
