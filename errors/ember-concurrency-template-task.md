---
title: "A template passed something that is not a task"
stage: runtime
messages:
  - text: "The first argument passed to the `${helperName}` helper should be a Task object (without quotes); you passed ${task}"
    package: "ember-concurrency"
    versions: ">=0.5.17 <0.6.0 || >=0.8.27"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The first argument passed to the `cancel-all` helper should be a Task or TaskGroup (without quotes); you passed ${cancelable}"
    package: "ember-concurrency"
    versions: ">=0.6.0 <5.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The first argument passed to the `perform` helper should be a Task object (without quotes); you passed ${task}"
    package: "ember-concurrency"
    versions: ">=0.6.0 <0.8.27"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The first argument passed to the `cancel-all` helper should be a Task (without quotes); you passed ${cancelable}"
    package: "ember-concurrency"
    versions: ">=5.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "As of Ember 3.20, invoking tasks directly with action or fn helpers is no longer supported due to underlying changes in Ember. Please use the `perform` helper instead, or wrap the task (e.g. `(perform ${propertyName})`) before passing it to the action or fn helpers."
    package: "ember-concurrency"
    versions: ">=1.3.0 <2.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "As of Ember 3.20, invoking tasks directly with action or fn helpers is no longer supported due to underlying changes in Ember. Please use the `perform` helper instead, or wrap the task (e.g. `(perform ${propertyName})`) before passing it to the action or fn helpers."
    package: "ember-concurrency"
    versions: ">=1.3.0 <2.0.0"
    note: "A deprecation warning, with the id `ember-concurrency.custom-invoke-invokable`."
  - text: "The onError argument passed to the `perform` helper should be a function or null; you passed ${onError}"
    package: "ember-concurrency"
    versions: ">=2.2.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      ```diff
      -<button {{on "click" (perform "save")}}>
      +<button type="button" {{on "click" (perform this.save)}}>
      ```

      `{{on "click" this.save.perform}}` works too.
reproductions:
  - packages:
      ember-source: "7.5.0"
      ember-concurrency: "5.3.1"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 ember-concurrency@5.3.1
      sed -i 's|plugins: \[\[|plugins: ["ember-concurrency/async-arrow-task-transform", [|' babel.config.js
    files:
      app/templates/application.gjs: |
        import perform from "ember-concurrency/helpers/perform";
        import { on } from "@ember/modifier";

        <template><button type="button" {{on "click" (perform "save")}}>Save</button></template>
    run: pnpm dev
    result: Click the button, and look at the browser console.
---

Tasks are objects. Their name in quotes is only a string.
