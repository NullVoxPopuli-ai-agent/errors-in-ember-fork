---
title: "`query` got one record, or `queryRecord` got a list"
stage: runtime
messages:
  - text: "The response to store.query is expected to be an array but it was a single record. Please wrap your response in an array or use `store.queryRecord` to query for a single record."
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "Expected the primary data returned by the serializer for a `queryRecord` response to be a single object or null but instead it was an array."
    package: "ember-data"
    versions: ">=2.6.0 <2.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Expected the primary data returned by the serializer for a 'queryRecord' response to be a single object or null but instead it was an array."
    package: "ember-data"
    versions: ">=2.13.0"
  - text: "The adapter returned an array for the primary data of a `queryRecord` response. This is deprecated as `queryRecord` should return a single record."
    package: "ember-data"
    versions: ">=2.6.0 <4.3.0"
    note: "A deprecation warning, with the id `ds.serializer.rest.queryRecord-array-response`."
  - text: "The adapter returned an array for the primary data of a `queryRecord` response. `queryRecord` should return a single record."
    package: "ember-data"
    versions: ">=4.3.0"
fixes:
  - kind: change-code
    steps: |
      Use `query` for a list and `queryRecord` for one record. If the server sends a list with one entry, take it out in the serializer:

      ```js
      normalizeQueryRecordResponse(store, schema, payload, id, requestType) {
        payload.data = payload.data[0] ?? null;
        return super.normalizeQueryRecordResponse(store, schema, payload, id, requestType);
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
          async query() {
            return { data: { id: '1', type: 'user', attributes: { name: 'Ada' } } };
          }
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.query('user', {});
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

Both send the same kind of request, but they expect a different answer.
