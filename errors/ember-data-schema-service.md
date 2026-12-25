---
title: "An old way to read schemas is deprecated"
stage: runtime
messages:
  - text: "Use `schema.hasResource({ type })` instead of `schema.doesTypeExist(type)`"
    package: "ember-data"
    versions: ">=5.3.13"
    note: "A deprecation warning, with the id `ember-data:schema-service-updates`."
  - text: "Use `schema.fields({ type })` instead of `schema.attributesDefinitionFor({ type })`"
    package: "ember-data"
    versions: ">=5.3.13"
    note: "A deprecation warning, with the id `ember-data:schema-service-updates`."
  - text: "Use `schema.fields({ type })` instead of `schema.relationshipsDefinitionFor({ type })`"
    package: "ember-data"
    versions: ">=5.3.13"
    note: "A deprecation warning, with the id `ember-data:schema-service-updates`."
  - text: "Use `store.schema` instead of `store.getSchemaDefinitionService()`"
    package: "ember-data"
    versions: ">=5.3.13"
    note: "A deprecation warning, with the id `ember-data:schema-service-updates`."
  - text: "Use `store.createSchemaService` instead of `store.registerSchemaDefinitionService()`"
    package: "ember-data"
    versions: ">=5.3.13"
    note: "A deprecation warning, with the id `ember-data:schema-service-updates`."
  - text: "Use `store.createSchemaService` instead of `store.registerSchema()`"
    package: "ember-data"
    versions: ">=5.3.13"
    note: "A deprecation warning, with the id `ember-data:schema-service-updates`."
  - text: "attributesDefinitionFor expects either a record identifier or an argument of shape { type: string }, received a string."
    package: "ember-data"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-string-arg-schemas`."
  - text: "relationshipsDefinitionFor expects either a record identifier or an argument of shape { type: string }, received a string."
    package: "ember-data"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-string-arg-schemas`."
  - text: "Using SnapshotRecordArray.type to access the ModelClass for a record is deprecated. Use store.modelFor(<modelName>) instead."
    package: "ember-data"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-snapshot-model-class-access`."
  - text: "Using Snapshot.type to access the ModelClass for a record is deprecated. Use store.modelFor(<modelName>) instead."
    package: "ember-data"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-snapshot-model-class-access`."
  - text: "Using RecordArray.type to access the ModelClass for a record is deprecated. Use store.modelFor(<modelName>) instead."
    package: "ember-data"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-snapshot-model-class-access`."
fixes:
  - kind: change-code
    steps: |
      | Old | New |
      | --- | --- |
      | `store.getSchemaDefinitionService()` | `store.schema` |
      | `schema.attributesDefinitionFor({ type })` | `schema.fields({ type })` |
      | `schema.relationshipsDefinitionFor({ type })` | `schema.fields({ type })` |
      | `schema.doesTypeExist(type)` | `schema.hasResource({ type })` |
      | `store.registerSchema(service)` | the `createSchemaService()` hook of the store |
      | `snapshot.type` | `store.modelFor(snapshot.modelName)` |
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
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.schema.doesTypeExist('user');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: ember-data-deprecate-string-arg-schemas"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-string-arg-schemas
  - title: "Deprecation guide: ember-data-deprecate-snapshot-model-class-access"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-snapshot-model-class-access
---

WarpDrive describes attributes and relationships in one list of fields.
