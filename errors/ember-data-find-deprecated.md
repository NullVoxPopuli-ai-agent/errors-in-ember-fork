---
title: "`store.find` is deprecated"
stage: runtime
messages:
  - text: "Using store.find is deprecated, use store.findRecord instead. Likely this means you are relying on the implicit store fetching behavior of routes unknowingly."
    package: "ember-data"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-store-find`."
fixes:
  - kind: change-code
    steps: |
      ```diff
      -model({ post_id }) { return this.store.find("post", post_id); }
      +model({ post_id }) { return this.store.findRecord("post", post_id); }
      ```

      If you do not call `find` yourself, a route has a `:post_id` segment and no `model` hook. Write the hook.
reproductions:
  - packages:
      ember-source: "4.12.4"
      ember-data: "4.11.3"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4 devDependencies.ember-data=4.11.3
      npm install --legacy-peer-deps
    files:
      app/models/user.js: |
        import Model, { attr } from '@ember-data/model';

        export default class UserModel extends Model {
          @attr name;
        }
      app/adapters/application.js: |
        import JSONAPIAdapter from '@ember-data/adapter/json-api';

        export default class ApplicationAdapter extends JSONAPIAdapter {
          async findRecord() {
            return { data: { id: '1', type: 'user', attributes: { name: 'Ada' } } };
          }
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { inject as service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.find('user', '1');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
related:
  - implicit-route-model-removed
---

Classic routes called `store.find` for you when `model` was missing.
