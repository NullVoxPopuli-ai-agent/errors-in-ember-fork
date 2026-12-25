---
title: "Some records are missing from a `findMany` response"
stage: runtime
messages:
  - text: "Ember Data expected to find records with the following ids in the adapter response but they were missing: ${missingRecords}"
    package: "ember-data"
    versions: ">=2.3.0 <3.2.0"
    note: "A warning."
  - text: 'Ember Data expected to find records with the following ids in the adapter response but they were missing: [ "${map}" ]'
    package: "ember-data"
    versions: ">=3.2.0 <4.7.0"
    note: "A warning."
  - text: 'Ember Data expected to find records with the following ids in the adapter response from findMany but they were missing: [ "${map}" ]'
    package: "ember-data"
    versions: ">=4.7.0"
    note: "A warning."
  - text: "adapter.findMany returned undefined, this was very likely a mistake"
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "Expected this adapter to implement findMany for coalescing"
    package: "ember-data"
    versions: ">=4.7.0"
fixes:
  - kind: change-code
    steps: |
      The server has to return every id in `?filter[id]=1,2,3`. If a record was deleted or the user may not see it, leave its id out of the relationship. Or turn the grouping off:

      ```js
      export default class extends JSONAPIAdapter {
        coalesceFindRequests = false;
      }
      ```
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
      app/models/user.js: |
        import Model, { attr } from '@ember-data/model';

        export default class UserModel extends Model {
          @attr name;
        }
      app/adapters/application.js: |
        import JSONAPIAdapter from '@ember-data/adapter/json-api';

        export default class ApplicationAdapter extends JSONAPIAdapter {
          coalesceFindRequests = true;

          async findMany() {
            return { data: [{ id: '1', type: 'user', attributes: { name: 'Ada' } }] };
          }
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return Promise.all([
              this.store.findRecord('user', '1'),
              this.store.findRecord('user', '2'),
            ]);
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

With `coalesceFindRequests`, ember-data asks for several records in one request.
