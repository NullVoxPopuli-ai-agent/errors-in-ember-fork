---
title: "The server answered with another id"
stage: runtime
messages:
  - text: "Cannot update the id for '${modelName}:${lid}' from '${oldId}' to '${id}'."
    package: "ember-data"
    versions: ">=3.13.0"
  - text: "'${modelName}' was saved to the server, but the response returned the new id '${id}', which has already been used with another record.'"
    package: "ember-data"
    versions: ">=2.14.11"
  - text: "An adapter cannot assign a new id to a record that already has an id. ${internalModel} had id: ${oldId} and you tried to update it with ${id}. This likely happened because your server returned data in response to a find or update that had a different id than the one you sent."
    package: "ember-data"
    versions: ">=2.3.0 <2.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "'${typeModelName}:${KEY}' was saved to the server, but the response does not have an id and your record does not either."
    package: "ember-data"
    versions: ">=2.10.0 <2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "'${typeModelName}' was saved to the server, but the response does not have an id and your record does not either."
    package: "ember-data"
    versions: ">=2.11.0"
  - text: "Cannot set ${identifierType} record's id to ${id}, because id is already ${identifierId}"
    package: "ember-data"
    versions: ">=4.7.0"
  - text: "Expected the ID received for the primary '${type}' resource being saved to match the current id '${id}' but received '${newId}'."
    package: "ember-data"
    versions: ">=4.12.8"
  - text: "The 'id' for a RecordIdentifier should not be updated once it has been set. Attempted to set id for '${lid}' to '${id}'."
    package: "ember-data"
    versions: ">=4.12.0"
    note: "A warning."
  - text: "Expected an id ${identifier} in response ${data}"
    package: "ember-data"
    versions: ">=4.12.0"
fixes:
  - kind: change-code
    steps: |
      When a record is created, the server has to answer with its new `id`. When a record is updated, it has to answer with the same `id`, or with status 204 and no body. If the server uses another key, map it:

      ```js
      export default class extends JSONSerializer {
        primaryKey = "_id";
      }
      ```
reproductions:
  - title: "Expected an id ${identifier} in response ${data}"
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
      app/adapters/application.js: |
        import JSONAPIAdapter from '@ember-data/adapter/json-api';

        export default class ApplicationAdapter extends JSONAPIAdapter {
          async createRecord() {
            return { data: { type: 'user' } };
          }
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.createRecord('user').save();
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
  - title: "Expected the ID received for the primary '${type}' resource being saved to match the…"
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
      app/adapters/application.js: |
        import JSONAPIAdapter from '@ember-data/adapter/json-api';

        export default class ApplicationAdapter extends JSONAPIAdapter {
          async updateRecord() {
            return { data: { id: '2', type: 'user' } };
          }
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            const user = this.store.push({ data: { id: '1', type: 'user', attributes: { name: 'Ada' } } });

            user.name = 'Grace';

            return user.save();
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

The store finds records by their id. If an id changes, two objects would stand for one record.
