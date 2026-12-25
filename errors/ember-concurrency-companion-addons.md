---
title: "An addon for ember-concurrency does not work with version 4"
stage: runtime
messages:
  - text: "Could not find module `ember-concurrency` imported from `ember-concurrency-decorators/index`"
    package: "loader.js"
  - text: "Could not find module `ember-concurrency/-task-property` imported from `ember-concurrency-test-waiter/define-modifier`"
    package: "loader.js"
fixes:
  - kind: migrate-off-addon
    when: "The error names `ember-concurrency-decorators`"
    package: "ember-concurrency-decorators"
    replacement: "ember-concurrency"
    steps: |
      ember-concurrency has the decorators itself since 2.0.0. Change the import:

      ```diff
      -import { task } from "ember-concurrency-decorators";
      +import { task } from "ember-concurrency";
      ```

      Version 5 has no decorators. There it is `save = task(async () => {})`.
  - kind: migrate-off-addon
    when: "The error names `ember-concurrency-test-waiter`"
    package: "ember-concurrency-test-waiter"
    replacement: "@ember/test-waiters"
    steps: |
      Remove `.withTestWaiter()` and the call of `defineModifier()`. Tell the tests about the work inside of the task instead:

      ```js
      import { waitForPromise } from "@ember/test-waiters";

      save = task(async () => {
        await waitForPromise(this.api.save());
      });
      ```
affects:
  - packages:
      ember-concurrency-decorators: "*"
  - packages:
      ember-concurrency-test-waiter: "*"
conflicts:
  - packages:
      ember-concurrency: ">=4.0.0"
      ember-concurrency-decorators: "*"
  - packages:
      ember-concurrency: ">=4.0.0"
      ember-concurrency-test-waiter: "*"
reproductions:
  - title: "ember-concurrency-decorators"
    packages:
      ember-source: "5.12.0"
      ember-concurrency: "4.0.6"
      ember-concurrency-decorators: "2.0.3"
    project: |
      npx --yes ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-concurrency@4.0.6 ember-concurrency-decorators@2.0.3
    files:
      app/components/save.js: |
        import Component from '@glimmer/component';
        import { task } from 'ember-concurrency-decorators';

        export default class Save extends Component {
          @task *run() {
            yield 1;
          }
        }
      app/components/save.hbs: |
        Save
      app/templates/application.hbs: |
        <Save />
    run: npx ember serve
    result: Open the page, and look at the browser console.
  - title: "ember-concurrency-test-waiter"
    packages:
      ember-source: "5.12.0"
      ember-concurrency: "4.0.6"
      ember-concurrency-test-waiter: "0.4.0"
    project: |
      npx --yes ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-concurrency@4.0.6 ember-concurrency-test-waiter@0.4.0
    files:
      app/components/save.js: |
        import Component from '@ember/component';
        import defineModifier from 'ember-concurrency-test-waiter/define-modifier';

        defineModifier();

        export default Component.extend({});
      app/components/save.hbs: |
        Save
      app/templates/application.hbs: |
        <Save />
    run: npx ember serve
    result: Open the page, and look at the browser console.
related:
  - ember-concurrency-removed-exports
  - ember-concurrency-private-import
---

Both are old v1 addons that import files of ember-concurrency. Version 4 is a v2 addon, so those files are not in the app any more unless the app imports them itself, and the private ones moved. Both addons still worked with version 2.3 and 3.1.

`ember-concurrency-async` and `ember-concurrency-ts` did not fail with version 4. Version 2.3 and newer do not need them.
