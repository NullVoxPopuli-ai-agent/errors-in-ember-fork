---
title: "The payload has fields that the model does not know"
stage: runtime
messages:
  - text: "The payload for '${typeModelName}' contains these unknown attributes: ${unknownAttributes}. Make sure they've been defined in your model."
    package: "ember-data"
    versions: ">=2.6.0 <4.5.0"
    note: "A warning."
  - text: "The payload for '${typeModelName}' contains these unknown relationships: ${unknownRelationships}. Make sure they've been defined in your model."
    package: "ember-data"
    versions: ">=2.6.0 <4.5.0"
    note: "A warning."
  - text: "The payload for '${typeModelName}' contains these unknown keys: ${data}. Make sure they've been defined in your model."
    package: "ember-data"
    versions: ">=2.3.0 <2.6.0 || >=2.8.0 <2.8.1"
    note: "A warning."
  - text: "There is no attribute or relationship with the name `${key}` on `${modelClassModelName}`. Check your serializers attrs hash."
    package: "ember-data"
    versions: ">=2.3.0"
    note: "A warning."
  - text: "Model '${record}' has no attribute named '${keyName}' defined."
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "Model '${record}' has no belongsTo relationship named '${keyName}' defined."
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "Model '${record}' has no hasMany relationship named '${keyName}' defined."
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "No field named ${prop} on ${identifierType}"
    package: "ember-data"
    versions: ">=5.6.0"
fixes:
  - kind: change-code
    steps: |
      Add the field to the model, or fix its name. JSON:API uses dashes, and models use camel case: `first-name` becomes `firstName`. For other names, use `attrs` or `keyForAttribute` in the serializer.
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
      app/serializers/application.js: |
        import JSONAPISerializer from '@ember-data/serializer/json-api';

        export default class ApplicationSerializer extends JSONAPISerializer {
          serialize(snapshot) {
            return { name: snapshot.attr('fullName') };
          }
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.createRecord('user').serialize();
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

The first warnings appear only when `DS_WARN_ON_UNKNOWN_KEYS` or `ds.warnOnUnknownKeys` is on. The others mean that your code asked for the field.
