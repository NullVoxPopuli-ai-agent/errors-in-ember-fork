---
title: "ember-concurrency 5 has no `dropTask`, `lastValue` or `taskGroup`"
stage: build
messages:
  - text: '[MISSING_EXPORT] "${name}" is not exported by "${path}/ember-concurrency/dist/index.js".'
    package: "rolldown"
  - text: "The requested module '${path}/ember-concurrency.js${query}' does not provide an export named '${name}'"
    package: "vite"
    note: "In the browser, with the Vite dev server."
  - text: "(0 , _emberConcurrency.${name}) is not a function"
    package: "ember-auto-import"
    note: "A `TypeError` in the browser, in a classic build."
fixes:
  - kind: change-code
    steps: |
      Write each one with `task`:

      | Before | With ember-concurrency 5 |
      | --- | --- |
      | `@dropTask *save() {}` | `save = task({ drop: true }, async () => {})` |
      | `@enqueueTask *save() {}` | `save = task({ enqueue: true }, async () => {})` |
      | `@keepLatestTask *save() {}` | `save = task({ keepLatest: true }, async () => {})` |
      | `@restartableTask *save() {}` | `save = task({ restartable: true }, async () => {})` |
      | `@lastValue("save") result;` | `get result() { return this.save.lastSuccessful?.value; }` |

      A task group has no replacement. Often one task that does the work of the group is enough.
  - kind: pin-dependency
    when: "There is no time to change the code, or an addon needs them"
    package: "ember-concurrency"
    version: "^4.0.6"
    steps: |
      Version 4 has them, with a deprecation for each. It does not work in a Vite app with ember-source 7.
affects:
  - packages:
      ember-concurrency: ">=4.0.0"
reproductions:
  - title: "A Vite build"
    packages:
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
        import { dropTask, lastValue } from "ember-concurrency";

        export default class Application extends Component {
          @lastValue("run") result;

          @dropTask *run() {
            yield 1;
          }

          <template>{{this.result}}</template>
        }
    run: pnpm vite build
  - title: "The Vite dev server"
    packages:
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
        import { dropTask, lastValue } from "ember-concurrency";

        export default class Application extends Component {
          @lastValue("run") result;

          @dropTask *run() {
            yield 1;
          }

          <template>{{this.result}}</template>
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
  - title: "A classic build"
    packages:
      ember-source: "5.12.0"
      ember-concurrency: "5.3.1"
    project: |
      npx --yes ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-concurrency@5.3.1
    files:
      app/components/save.js: |
        import Component from '@ember/component';
        import { taskGroup } from 'ember-concurrency';

        export default Component.extend({
          all: taskGroup().drop(),
        });
      app/components/save.hbs: |
        Save
      app/templates/application.hbs: |
        <Save />
    run: npx ember serve
    result: Open the page, and look at the browser console.
related:
  - ember-concurrency-classic-syntax
  - ember-concurrency-options
---

ember-concurrency 5 has one way to write a task. These names are gone: `dropTask`, `enqueueTask`, `keepLatestTask`, `restartableTask`, `lastValue`, `taskGroup`, and the `…TaskGroup` decorators.
