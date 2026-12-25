---
title: "A property that the page uses changed without `@tracked`"
stage: runtime
messages:
  - text: 'You attempted to update ${object}.${keyName} to "${value}", but it is being tracked by a tracking context, such as a template, computed property, or observer. In order to make sure the context updates properly, you must invalidate the property when updating it. You can mark the property as `@tracked`, or use `@ember/object#set` to do this.'
    package: "ember-source"
    versions: ">=3.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    when: "The property is on your class"
    steps: |
      Add `@tracked`.

      ```diff
      +import { tracked } from "@glimmer/tracking";

       class Counter extends Component {
      -  count = 0;
      +  @tracked count = 0;
       }
      ```
  - kind: change-code
    when: "You can't change the class"
    steps: |
      Set it with `set` from `@ember/object`.

      ```js
      import { set } from "@ember/object";

      set(record, "isOpen", true);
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
        import { computed } from "@ember/object";
        import { on } from "@ember/modifier";

        export default class Application extends Component {
          count = 0;

          @computed("count")
          get double() {
            return this.count * 2;
          }

          add = () => {
            this.count++;
          };

          <template><button type="button" {{on "click" this.add}}>{{this.double}}</button></template>
        }
    run: pnpm dev
    result: Click the button, and look at the browser console.
---

A computed property or an observer names this property as one that it depends on, as in `@computed("count")`. A plain assignment does not tell Ember that it changed, so the page would keep the old value.
