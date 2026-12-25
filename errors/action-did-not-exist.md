---
title: "A template refers to an action that does not exist"
stage: runtime
messages:
  - text: "The action '${actionName}' did not exist on ${target}"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "${object} had no action handler for: ${actionName}"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Define the method on the class behind the template, and pass it with `this.`.

      ```gjs
      import Component from "@glimmer/component";
      import { action } from "@ember/object";
      import { on } from "@ember/modifier";

      export default class SaveButton extends Component {
        @action
        save() {}

        <template><button type="button" {{on "click" this.save}}>Save</button></template>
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
          didInsertElement() {
            super.didInsertElement(...arguments);
            this.send("save");
          }
        }

        <template><Panel /></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - template-action-removed
  - actions-name-clash
---

`{{action "save"}}` looks for a method named `save` in the `actions` hash of the component or controller. It is not there, or its name is spelled differently.
