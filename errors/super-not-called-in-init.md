---
title: "`init` or `constructor` did not call `super`"
stage: runtime
messages:
  - text: "You must call `super.init(...arguments);` or `this._super(...arguments)` when overriding `init` on a framework object. Please update ${object} to call `super.init(...arguments);` from `init` when using native classes or `this._super(...arguments)` when using `EmberObject.extend()`."
    package: "ember-source"
    versions: ">=3.20.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You must pass both the owner and args to super() in your component: ${constructorName}. You can pass them directly, or use ...arguments to pass all arguments through."
    package: "@glimmer/component"
    versions: ">=1.0.0"
fixes:
  - kind: change-code
    steps: |
      ```js
      // classic class, service, route or controller
      init() {
        super.init(...arguments);
      }

      // Glimmer component
      constructor(owner, args) {
        super(owner, args);
      }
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
        import Component from "@ember/component";

        class Panel extends Component {
          init() {}
        }

        <template><Panel /></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

Ember sets up the object in the parent's `init` or `constructor`. If that does not run, or runs without its arguments, the object has no owner and no arguments.
