---
title: "A relationship in the payload has the wrong shape"
stage: runtime
messages:
  - text: "A ${parentType} record was pushed into the store with the value of ${key} being ${id}, but ${key} is a belongsTo relationship so the value must not be an array. You should probably check your data payload or serializer."
    package: "ember-data"
    versions: ">=2.3.0 <3.4.4 || >=3.5.0"
  - text: "A ${internalModelModelName} record was pushed into the store with the value of ${key} being '${data}', but ${key} is a belongsTo relationship so the value must not be an array. You should probably check your data payload or serializer."
    package: "ember-data"
    versions: ">=3.4.0"
  - text: "A ${parentType} record was pushed into the store with the value of ${key} being '${ids}', but ${key} is a hasMany relationship so the value must be an array. You should probably check your data payload or serializer."
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "Encountered a relationship identifier without a type for the ${kind} relationship '${key}' on ${internalModel}, expected a json-api identifier with type '${metaType}' but found '${data}'. Please check your serializer and make sure it is serializing the relationship payload into a JSON API format."
    package: "ember-data"
    versions: ">=3.4.0 <3.28.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Encountered a relationship identifier without an id for the ${kind} relationship '${key}' on ${internalModel}, expected a json-api identifier but found '${data}'. Please check your serializer and make sure it is serializing the relationship payload into a JSON API format."
    package: "ember-data"
    versions: ">=3.4.0 <3.28.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Encountered a relationship identifier without a type for the ${kind} relationship '${key}' on <${identifierType}:${identifierId}>, expected a json-api identifier with type '${metaType}' but found '${data}'. Please check your serializer and make sure it is serializing the relationship payload into a JSON API format."
    package: "ember-data"
    versions: ">=3.28.0 <4.12.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Encountered a relationship identifier without an id for the ${kind} relationship '${key}' on <${identifierType}:${identifierId}>, expected a json-api identifier but found '${data}'. Please check your serializer and make sure it is serializing the relationship payload into a JSON API format."
    package: "ember-data"
    versions: ">=3.28.0 <4.12.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: |-
      Encountered a relationship identifier without a type for the ${kind} relationship '${key}' on <${identifierType}:${identifierId}>, expected an identifier with type '${metaType}' but found

      '${data}'

      Please check your serializer and make sure it is serializing the relationship payload into a JSON API format.
    package: "ember-data"
    versions: ">=4.12.0"
  - text: |-
      Encountered a relationship identifier without an id for the ${kind} relationship '${key}' on <${identifierType}:${identifierId}>, expected an identifier but found

      '${data}'

      Please check your serializer and make sure it is serializing the relationship payload into a JSON API format.
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "You have pushed a record of type '${typeModelName}' with '${key}' as a link, but the value of that link is not a string."
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "You pushed a record of type '${typeModelName}' with a relationship '${key}' configured as 'async: false'. You've included a link but no primary data, this may be an error in your payload."
    package: "ember-data"
    versions: ">=2.11.0 <3.2.2 || >=3.3.0 <3.3.2"
    note: "A warning."
  - text: "You pushed a record of type '${internalModelModelName}' with a relationship '${key}' configured as 'async: false'. You've included a link but no primary data, this may be an error in your payload. EmberData will treat this relationship as known-to-be-empty."
    package: "ember-data"
    versions: ">=3.2.2 <3.3.0 || >=3.3.2 <5.6.0"
    note: "A warning."
  - text: "You pushed a record of type '${type}' with a relationship '${field}' configured as 'async: false'. You've included a link but no primary data, this may be an error in your payload. WarpDrive will treat this relationship as known-to-be-empty."
    package: "ember-data"
    versions: ">=5.6.0"
    note: "A warning."
fixes:
  - kind: change-code
    steps: |
      `belongsTo` takes one object or `null`, and `hasMany` takes an array. Both need `type` and `id`.

      ```json
      {
        "relationships": {
          "author": { "data": { "type": "user", "id": "1" } },
          "comments": { "data": [{ "type": "comment", "id": "7" }] }
        }
      }
      ```

      If the server sends something else, change it in `normalize` of the serializer. A relationship with only a link needs `async: true`.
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
        import Model, { belongsTo } from '@ember-data/model';

        export default class UserModel extends Model {
          @belongsTo('user', { async: false, inverse: null }) boss;
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.push({
              data: { id: '1', type: 'user', relationships: { boss: { data: [] } } },
            });
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

ember-data checks the payload against the model. It does not repair it, because it could not know which of the two is right.
