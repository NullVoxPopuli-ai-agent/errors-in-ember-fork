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
links:
  - title: "Deprecation guide: ember-data-deprecate-string-arg-schemas"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-string-arg-schemas
  - title: "Deprecation guide: ember-data-deprecate-snapshot-model-class-access"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-snapshot-model-class-access
---

WarpDrive describes attributes and relationships in one list of fields.
