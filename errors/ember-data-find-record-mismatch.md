---
title: "`findRecord` got an answer that does not fit"
stage: runtime
messages:
  - text: "You requested a record of type '${typeClassModelName}' with id '${id}' but the adapter returned a payload with primary data having an id of '${dataId}'. Use 'store.findRecord()' when the requested id is the same as the one returned by the adapter. In other cases use 'store.queryRecord()' instead http://emberjs.com/api/data/classes/DS.Store.html#method_queryRecord"
    package: "ember-data"
    versions: ">=2.11.0 <2.16.0"
    note: "A warning."
  - text: "You requested a record of type '${modelName}' with id '${id}' but the adapter returned a payload with primary data having an id of '${dataId}'. Use 'store.findRecord()' when the requested id is the same as the one returned by the adapter. In other cases use 'store.queryRecord()' instead https://emberjs.com/api/data/classes/DS.Store.html#method_queryRecord"
    package: "ember-data"
    versions: ">=2.16.0 <3.12.6 || >=3.13.0 <3.14.0"
    note: "A warning."
  - text: "You requested a record of type '${modelName}' with id '${id}' but the adapter returned a payload with primary data having an id of '${dataId}'. Use 'store.findRecord()' when the requested id is the same as the one returned by the adapter. In other cases use 'store.queryRecord()' instead."
    package: "ember-data"
    versions: ">=3.12.6 <3.13.0 || >=3.14.0"
    note: "A warning."
  - text: "The 'findRecord' request for ${modelName}:${id} resolved indicating success but contained no primary data. To indicate a 404 not found you should either reject the promise returned by the adapter's findRecord method or throw a NotFoundError."
    package: "ember-data"
    versions: ">=3.28.0"
  - text: "Ember Data expected the primary data returned from a `findRecord` response to be an object but instead it found an array."
    package: "ember-data"
    versions: ">=2.4.0 <2.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Ember Data expected the primary data returned from a 'findRecord' response to be an object but instead it found an array."
    package: "ember-data"
    versions: ">=2.13.0"
  - text: "You made a request for a ${typeClassKey} with id ${id}, but the adapter's response did not have any data"
    package: "ember-data"
    versions: ">=2.3.0 <2.4.0 || >=2.8.0 <2.8.1"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You made a `findRecord` request for a ${typeClassKey} with id ${id}, but the adapter's response did not have any data"
    package: "ember-data"
    versions: ">=2.4.0 <2.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You made a `findMany` request for a ${typeClassKey} with ids ${ids}, but the adapter's response did not have any data"
    package: "ember-data"
    versions: ">=2.4.0 <2.6.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You made a `findHasMany` request for a ${internalModelModelName}'s `${key}` relationship, using link ${link}, but the adapter's response did not have any data"
    package: "ember-data"
    versions: ">=2.4.0 <2.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You made a `findAll` request for ${typeClassKey}records, but the adapter's response did not have any data"
    package: "ember-data"
    versions: ">=2.4.0 <2.6.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You made a `queryRecord` request for ${typeClassKey}records, with query `${query}`, but the adapter's response did not have any data"
    package: "ember-data"
    versions: ">=2.4.0 <2.6.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You made a `findMany` request for ${typeClassModelName} records with ids ${ids}, but the adapter's response did not have any data"
    package: "ember-data"
    versions: ">=2.6.0 <2.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You made a `findAll` request for ${typeClassModelName} records, but the adapter's response did not have any data"
    package: "ember-data"
    versions: ">=2.6.0 <2.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You made a 'findRecord' request for a '${modelName}' with id '${id}', but the adapter's response did not have any data"
    package: "ember-data"
    versions: ">=2.13.0"
  - text: "You made a 'findMany' request for '${modelName}' records with ids '[${ids}]', but the adapter's response did not have any data"
    package: "ember-data"
    versions: ">=2.13.0"
  - text: "You made a 'findHasMany' request for a ${internalModelModelName}'s '${key}' relationship, using link '${link}' , but the adapter's response did not have any data"
    package: "ember-data"
    versions: ">=2.13.0"
  - text: "You made a 'findAll' request for '${modelName}' records, but the adapter's response did not have any data"
    package: "ember-data"
    versions: ">=2.13.0"
fixes:
  - kind: change-code
    steps: |
      `findRecord` needs one record, with the id that you asked for. For "the current user" and the like, use `queryRecord`:

      ```js
      this.store.queryRecord("user", { me: true });
      ```

      If there is no such record, answer with status 404 and not with an empty 200.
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
          async findRecord() {
            return { data: { id: '2', type: 'user' } };
          }
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.findRecord('user', '1');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

`findRecord("user", "me")` would store the answer under an id that the record does not have.
