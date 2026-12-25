---
title: "The `Store` class extends `EmberObject`"
stage: runtime
messages:
  - text: |-
      The Store class extending from EmberObject is deprecated.
      Please remove usage of EmberObject APIs and mark your class as not requiring it.

      To mark the class as no longer extending from EmberObject, in ember-cli-build.js
      set the following config:

      ```js
      const app = new EmberApp(defaults, {
        emberData: {
          deprecations: {
            DEPRECATE_STORE_EXTENDS_EMBER_OBJECT: false
          }
        }
      });
      ```
    package: "ember-data"
    versions: ">=5.3.13"
    note: "A deprecation warning, with the id `ember-data:deprecate-store-extends-ember-object`."
fixes:
  - kind: change-config
    steps: |
      Make sure that your store does not use `get`, `set`, `computed`, mixins or `reopen`. Then turn the old parent class off in the build:

      ```js
      // ember-cli-build.js
      emberData: { deprecations: { DEPRECATE_STORE_EXTENDS_EMBER_OBJECT: false } }
      ```

      For `@warp-drive/build`, pass the same `deprecations` to `setConfig`.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-data: "5.3.13"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-data=5.3.13
      npm install --legacy-peer-deps
    files:
      app/services/store.js: |
        import Store from 'ember-data/store';

        export default Store.extend({});
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store;
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-store-extends-ember-object
---

A store without the parent class is smaller, and works outside of Ember.
