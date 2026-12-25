---
title: "An ember-concurrency task was not compiled"
stage: runtime
messages:
  - text: |-
      It appears you're attempting to use the new task(async () => { ... }) syntax, but the async arrow task function you've provided is not being properly compiled by Babel.

      Possible causes / remedies:

      1. You must pass the async function expression directly to the task() function (it is not currently supported to pass in a variable containing the async arrow fn, or any other kind of indirection)
      2. The new task syntax is only supported by native classes. Ensure that this is one.
      3. If this code is in an addon, please ensure the addon specifies ember-concurrency "2.3.0" or higher in "dependencies" (not "devDependencies")
      4. Ensure that there is only one version of ember-concurrency v2.3.0+ being used in your project (including nested dependencies) and consider using npm/yarn/pnpm resolutions to enforce a single version is used
    package: "ember-concurrency"
    versions: ">=2.3.7 <4.0.6"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: |-
      It appears you're attempting to use the new task(async () => { ... }) syntax, but the async arrow task function you've provided is not being properly compiled by Babel.

      Possible causes / remedies:

      1. You must pass the async function expression directly to the task() function (it is not currently supported to pass in a variable containing the async arrow fn, or any other kind of indirection)
      2. The new task syntax is only supported by native classes. Ensure that this is one.
      3. If this code is in an addon, please ensure the addon specifies ember-concurrency "2.3.0" or higher in "dependencies" (not "devDependencies")
      4. Ensure that there is only one version of ember-concurrency v2.3.0+ being used in your project (including nested dependencies) and consider using npm/yarn/pnpm resolutions to enforce a single version is used
      5. Ensure that you have registered the Babel transform that Ember Concurrency uses to transform tasks in the "async-arrow" notation, see https://ember-concurrency.com/docs/v4-upgrade
    package: "ember-concurrency"
    versions: ">=4.0.6"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The task() syntax you're using for the task named ${taskName} is incorrect."
    package: "ember-concurrency"
    versions: ">=2.3.7"
fixes:
  - kind: change-config
    steps: |
      Add the plugin of ember-concurrency to the Babel config, before the others.

      ```js
      // babel.config.mjs, with Vite
      plugins: ["ember-concurrency/async-arrow-task-transform", /* … */]
      ```

      ```js
      // ember-cli-build.js, in a classic build
      babel: { plugins: [require.resolve("ember-concurrency/async-arrow-task-transform")] }
      ```

      An addon with tasks needs the plugin in its own Babel config.
  - kind: change-config
    when: "The plugin is there, but in the config of another blueprint"
    steps: |
      The plugin is in a place that the build does not read.

      - A classic build reads `babel: { plugins: […] }` in `ember-cli-build.js`. It ignores a `babel.config.mjs`, and `plugins` inside of `"ember-cli-babel"`.
      - A Vite app reads `babel.config.mjs` or `babel.config.js`. It does not compile your code with the `babel` option of `ember-cli-build.mjs`.
  - kind: change-code
    when: "The plugin is there already"
    steps: |
      Pass the async arrow function directly to `task`, as the value of a class field.

      ```js
      save = task({ drop: true }, async (record) => {
        await record.save();
      });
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
    files:
      app/templates/application.gjs: |
        import Component from "@glimmer/component";
        import { task } from "ember-concurrency";
        import { on } from "@ember/modifier";

        export default class Application extends Component {
          run = task(async () => {});

          <template><button type="button" {{on "click" this.run}}>Run</button></template>
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

Babel turns the async function into a generator, because a promise can't be canceled halfway. Without the plugin, nothing does that.
