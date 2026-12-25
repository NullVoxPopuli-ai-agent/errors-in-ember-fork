---
title: "A linked or self-canceling task is used in a wrong way"
stage: runtime
messages:
  - text: "You performed a .linked() task without immediately yielding/returning it. This is currently unsupported (but might be supported in future version of ember-concurrency)."
    package: "ember-concurrency"
    versions: ">=0.8.27"
    note: "A warning."
  - text: "You can only call .linked() from within a task."
    package: "ember-concurrency"
    versions: ">=0.8.27"
  - text: 'ember-concurrency detected a potentially hazardous "self-cancel loop" between parent task `${propertyName}` and child task `${propertyName}`. If you want child task `${propertyName}` to be canceled when parent task `${propertyName}` is canceled, please change `.perform()` to `.linked().perform()`. If you want child task `${propertyName}` to keep running after parent task `${propertyName}` is canceled, change it to `.unlinked().perform()`'
    package: "ember-concurrency"
    versions: ">=0.8.27"
    note: "A warning."
fixes:
  - kind: change-code
    steps: |
      Await a linked child directly in the parent task.

      ```js
      parent = task(async () => {
        await this.child.linked().perform();
      });
      ```

      If a child cancels its parent on purpose, call the child with `.unlinked()`.
---

`linked()` ends the child when the parent ends. That needs a parent that waits.
