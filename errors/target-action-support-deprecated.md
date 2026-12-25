---
title: "`send` and `triggerAction` are deprecated"
stage: runtime
messages:
  - text: "Calling `.send()` on ${object} is deprecated. Invoke the corresponding method directly."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `target-action-support`."
  - text: "Calling `triggerAction` on ${object} is deprecated. Invoke the target method directly."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `target-action-support`."
  - text: "The `TargetActionSupport` mixin is deprecated. Invoke the target method directly instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `target-action-support`."
fixes:
  - kind: change-code
    steps: |
      Call the method.

      ```diff
      -actions = {
      -  save() { … },
      -};
      -submit() { this.send("save"); }
      +@action
      +save() { … }
      +submit() { this.save(); }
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
          actions = { save() {} };

          didInsertElement() {
            this.send("save");
          }
        }

        <template><Panel /></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/target-action-support
---

Both look up an action by its name. A direct call does the same thing, and an editor can follow it.
