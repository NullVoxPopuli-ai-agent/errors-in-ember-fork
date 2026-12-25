---
title: "A task has options that do not fit together"
stage: runtime
messages:
  - text: "Cannot set multiple buffer policies on a task or task group. ${schedulerPolicyClass} has already been set for task or task group '${objName}'"
    package: "ember-concurrency"
    versions: ">=2.0.0 <5.0.0"
  - text: "Cannot set multiple buffer policies on a task. ${schedulerPolicyClass} has already been set for task '${objName}'"
    package: "ember-concurrency"
    versions: ">=5.0.0"
  - text: "Task option '${key}' is not recognized as a supported option."
    package: "ember-concurrency"
    versions: ">=2.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "maxConcurrency must be an integer (Task '${name}')"
    package: "ember-concurrency"
    versions: ">=2.0.0 <2.2.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Cannot use both 'group' and other concurrency-constraining task modifiers (e.g. 'drop', 'enqueue', 'restartable')"
    package: "ember-concurrency"
    versions: ">=2.2.0 <5.0.0"
  - text: "ember-concurrency does not currently support using both 'group' with other task modifiers (e.g. 'drop', 'enqueue', 'restartable')"
    package: "ember-concurrency"
    versions: ">=2.0.0 <2.2.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "ember-concurrency: Expected group '${taskGroupPath}' to be defined but was not found."
    package: "ember-concurrency"
    versions: ">=2.0.0 <2.2.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Expected group '${taskGroupPath}' to be defined but was not found."
    package: "ember-concurrency"
    versions: ">=2.2.0 <5.0.0"
  - text: "A modifier with the name '${name}' has already been defined."
    package: "ember-concurrency"
    versions: ">=2.2.0"
fixes:
  - kind: change-code
    steps: |
      Use one of `drop`, `enqueue`, `keepLatest` or `restartable`, and `maxConcurrency` with it if you like.

      ```js
      upload = task({ enqueue: true, maxConcurrency: 3 }, async (file) => {});
      ```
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
        import Component from "@glimmer/component";
        import { task } from "ember-concurrency";
        import { on } from "@ember/modifier";

        export default class Application extends Component {
          run = task({ drop: true, restartable: true }, async () => {});

          <template><button type="button" {{on "click" this.run.perform}}>Run</button></template>
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

Each of the four says what happens to a second call while the first one runs, so only one can apply.
