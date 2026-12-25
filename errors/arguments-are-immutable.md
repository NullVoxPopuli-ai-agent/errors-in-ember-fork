---
title: "Code set a property on `this.args`"
stage: runtime
messages:
  - text: "You attempted to set ${prop} on the arguments of a component, helper, or modifier. Arguments are immutable and cannot be updated directly, they always represent the values that is passed down. If you want to set default values, you should use a getter and local tracked state instead."
    package: "ember-source"
    versions: ">=3.22.0 <4.5.0"
  - text: "You attempted to set ${prop} on the arguments of a component, helper, or modifier. Arguments are immutable and cannot be updated directly; they always represent the values that are passed down. If you want to set default values, you should use a getter and local tracked state instead."
    package: "ember-source"
    versions: ">=4.5.0"
fixes:
  - kind: change-code
    steps: |
      To give an argument a default, use a getter. To change the value, call a function that the parent passed.

      ```js
      get size() {
        return this.args.size ?? "medium";
      }

      @action
      select(item) {
        this.args.onSelect?.(item);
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
        import Component from "@glimmer/component";
        import { on } from "@ember/modifier";

        class Counter extends Component {
          add = () => {
            this.args.count = this.args.count + 1;
          };

          <template><button type="button" {{on "click" this.add}}>{{@count}}</button></template>
        }

        <template><Counter @count={{1}} /></template>
    run: pnpm dev
    result: Click the button, and look at the browser console.
---

Arguments belong to the component that passed them. They go down only, so a change has to happen where the value lives.
