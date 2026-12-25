---
title: "An Ember array method was used on an array query param"
stage: runtime
messages:
  - text: "`${name}` was used on the array value of a query param. This value becomes a native array. Use native array methods, and assign a new array to the property to change the query param."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
fixes:
  - kind: change-code
    steps: |
      Use native methods, and assign a new array to change the query param.

      ```diff
      -this.tags.pushObject("new");
      +this.tags = [...this.tags, "new"];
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
      app/app.js: |
        import Application from "@ember/application";

        export default class App extends Application {
          modules = {
            ...import.meta.glob("./router.*", { eager: true }),
            ...import.meta.glob("./controllers/**/*", { eager: true }),
            ...import.meta.glob("./templates/**/*", { eager: true }),
          };
        }
      app/controllers/application.js: |
        import Controller from "@ember/controller";

        export default class ApplicationController extends Controller {
          queryParams = ["tags"];
          tags = [];

          add = () => {
            this.tags.pushObject("new");
          };
        }
      app/templates/application.gjs: |
        import { on } from "@ember/modifier";

        <template><button type="button" {{on "click" @controller.add}}>Add</button></template>
    run: pnpm dev
    result: Click the button, and look at the browser console.
---

The router wraps the value of an array query param in `A()`. In ember-source 8.0 the value is a native array.
