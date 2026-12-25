---
title: "An old ember-concurrency syntax is no longer supported"
stage: runtime
messages:
  - text: "Using task(...) in any form other than `task(async () => {})` is no longer supported since ember-concurrency v5. Please use the modern syntax instead (and consider using one of ember-concurrency's codemods)."
    package: "ember-concurrency"
    versions: ">=5.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Using task() in any form other than `taskName = task(async () => {})` is deprecated. Please use the modern syntax instead (and consider using one of ember-concurrency's codemods)."
    package: "ember-concurrency"
    versions: ">=4.0.6 <5.0.0"
    note: "A deprecation warning, with the id `ember-concurrency.deprecate-classic-task-api`."
  - text: "Using @task decorator (or any of its variants) is deprecated. Please use modern `taskName = task(async () => {})` syntax instead"
    package: "ember-concurrency"
    versions: ">=4.0.6 <5.0.0"
    note: "A deprecation warning, with the id `ember-concurrency.deprecate-decorator-task`."
  - text: "@lastValue is deprecated is deprecated along with all ember-concurrency decorators. Please use a getter that references taskName.lastSuccessful.value instead."
    package: "ember-concurrency"
    versions: ">=4.0.6 <5.0.0"
    note: "A deprecation warning, with the id `ember-concurrency.deprecate-decorator-last-value`."
  - text: "Task Groups are deprecated. There is no direct replacement for Task Groups and some refactoring may be necessary."
    package: "ember-concurrency"
    versions: ">=4.0.6 <5.0.0"
    note: "A deprecation warning, with the id `ember-concurrency.deprecate-task-group`."
  - text: "waitForProperty is deprecated due to its use of observers. Consider using a polling approach instead."
    package: "ember-concurrency"
    versions: ">=4.0.6"
    note: "A deprecation warning, with the id `ember-concurrency.deprecate-wait-for-property`."
  - text: "Cannot create task if a task definition is not provided as generator function or encapsulated task."
    package: "ember-concurrency"
    versions: ">=2.0.0 <5.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Cannot create task if a task definition is not provided as generator function"
    package: "ember-concurrency"
    versions: ">=5.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Task definition must be a generator function or encapsulated task."
    package: "ember-concurrency"
    versions: ">=2.0.0 <2.2.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      ```diff
      -@task({ restartable: true }) *search(term) {
      -  yield timeout(250);
      -  return yield this.api.search(term);
      -}
      +search = task({ restartable: true }, async (term) => {
      +  await timeout(250);
      +  return await this.api.search(term);
      +});
      ```

      `@lastValue("search") results` becomes `get results() { return this.search.lastSuccessful?.value; }`.
  - kind: pin-dependency
    when: "An addon still uses the old syntax"
    package: "ember-concurrency"
    version: "^4.0.6"
    steps: |
      Version 4 supports both. Upgrade the addon when it can.
reproductions:
  - packages:
      ember-source: "7.5.0"
      ember-concurrency: "5.3.1"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 ember-concurrency@5.3.1
    files:
      app/templates/application.gjs: |
        import Component from "@glimmer/component";
        import { task } from "ember-concurrency";
        import { on } from "@ember/modifier";

        export default class Application extends Component {
          run = task(this, function* () {});

          <template><button type="button" {{on "click" this.run}}>Run</button></template>
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - ember-concurrency-babel-config
---

ember-concurrency 5 keeps only one way to write a task.
