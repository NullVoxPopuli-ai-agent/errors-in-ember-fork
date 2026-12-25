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
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/target-action-support
---

Both look up an action by its name. A direct call does the same thing, and an editor can follow it.
