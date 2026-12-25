---
title: "A record id or type is not in its normal form"
stage: runtime
messages:
  - text: "The resource type '${type}' is not normalized. Update your application code to use '${result}' instead of '${type}'."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-non-strict-types`."
  - text: "The resource id '<${id}> ${id} ' is not normalized. Update your application code to use '${normalized}' instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-non-strict-id`."
  - text: "Resource IDs must be a non-empty string or null. Received '${id}'."
    package: "ember-data"
    versions: ">=5.3.0"
  - text: "Expected id to be a string or number, recieved ${id}"
    package: "ember-data"
    versions: ">=3.13.0 <3.15.0"
  - text: "Expected id to be a string or number, received ${id}"
    package: "ember-data"
    versions: ">=3.15.0"
  - text: "You must include an 'id' for the resource data ${type}"
    package: "ember-data"
    versions: ">=5.0.0"
    note: "The id is missing, or it is an empty string."
fixes:
  - kind: change-code
    steps: |
      Pass ids as strings, and types in singular with dashes.

      ```diff
      -this.store.findRecord("blogPosts", 1);
      +this.store.findRecord("blog-post", "1");
      ```

      If you can't change all calls at once, tell the store how to normalize. See the guide below.
reproductions:
  - title: "Expected id to be a string or number, received ${id}"
    packages:
      ember-source: "5.12.0"
      ember-data: "5.3.13"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-data=5.3.13
      npm install --legacy-peer-deps
    files:
      app/models/user.js: |
        import Model, { attr } from '@ember-data/model';

        export default class UserModel extends Model {
          @attr name;
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.findRecord('user', '');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
  - title: "The resource id '<${id}> ${id} ' is not normalized. Update your application code to use…"
    packages:
      ember-source: "5.12.0"
      ember-data: "5.3.13"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-data=5.3.13
      npm install --legacy-peer-deps
    files:
      app/models/user.js: |
        import Model, { attr } from '@ember-data/model';

        export default class UserModel extends Model {
          @attr name;
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.createRecord('user', { id: 1 });
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: ember-data-deprecate-non-strict-types"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-non-strict-types
  - title: "Deprecation guide: ember-data-deprecate-non-strict-id"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-non-strict-id
---

The store used to turn `1` into `"1"` and `blogPosts` into `blog-post` on each call. Now it takes the values as they are.
