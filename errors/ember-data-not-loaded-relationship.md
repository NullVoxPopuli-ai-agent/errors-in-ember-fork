---
title: "A synchronous relationship was read before its records were loaded"
stage: runtime
messages:
  - text: "You looked up the '${key}' relationship on a '${typeModelName}' with id ${recordId} but some of the associated records were not loaded. Either make sure they are all loaded together with the parent record, or specify that the relationship is async (`DS.belongsTo({ async: true })`)"
    package: "ember-data"
    versions: ">=2.3.0 <3.12.6 || >=3.13.0 <3.14.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You looked up the '${key}' relationship on a '${typeModelName}' with id ${recordId} but some of the associated records were not loaded. Either make sure they are all loaded together with the parent record, or specify that the relationship is async (`DS.hasMany({ async: true })`)"
    package: "ember-data"
    versions: ">=2.3.0 <2.13.0 || >=3.2.0 <3.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You looked up the '${key}' relationship on a '${typeModelName}' with id ${recordId} but some of the associated records were not loaded. Either make sure they are all loaded together with the parent record, or specify that the relationship is async ('DS.hasMany({ async: true })')"
    package: "ember-data"
    versions: ">=2.13.0 <3.2.0 || >=3.4.0 <3.4.4 || >=3.5.0 <3.12.6 || >=3.13.0 <3.14.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You looked up the '${key}' relationship on a '${typeModelName}' with id ${internalModelId} but some of the associated records were not loaded. Either make sure they are all loaded together with the parent record, or specify that the relationship is async (`DS.${kind}({ async: true })`)"
    package: "ember-data"
    versions: ">=3.2.0 <3.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You looked up the '${key}' relationship on a '${identifierType}' with id null but some of the associated records were not loaded. Either make sure they are all loaded together with the parent record, or specify that the relationship is async (`belongsTo({ async: true })`)"
    package: "ember-data"
    versions: ">=4.5.0 <4.7.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You looked up the '${key}' relationship on a '${identifierType}' with id null but some of the associated records were not loaded. Either make sure they are all loaded together with the parent record, or specify that the relationship is async ('hasMany({ async: true })')"
    package: "ember-data"
    versions: ">=4.5.0 <4.7.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You looked up the '${key}' relationship on a '${identifierType}' with id null but some of the associated records were not loaded. Either make sure they are all loaded together with the parent record, or specify that the relationship is async (`belongsTo(<type>, { async: true, inverse: <inverse> })`)"
    package: "ember-data"
    versions: ">=4.7.0"
  - text: "You looked up the '${key}' relationship on a '${identifierType}' with id null but some of the associated records were not loaded. Either make sure they are all loaded together with the parent record, or specify that the relationship is async ('hasMany(<type>, { async: true, inverse: <inverse> })')"
    package: "ember-data"
    versions: ">=4.7.0"
  - text: "You looked up the '${key}' relationship on a '${parentInternalModelModelName}' with id ${parentInternalModelId} but some of the associated records were not loaded. Either make sure they are all loaded together with the parent record, or specify that the relationship is async (`belongsTo({ async: true })`)"
    package: "ember-data"
    versions: ">=3.12.6 <3.13.0 || >=3.14.0 <4.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You looked up the '${key}' relationship on a '${typeModelName}' with id ${id} but some of the associated records were not loaded. Either make sure they are all loaded together with the parent record, or specify that the relationship is async ('hasMany({ async: true })')"
    package: "ember-data"
    versions: ">=3.12.6 <3.13.0 || >=3.14.0 <4.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You looked up the '${key} (source: ${name})' relationship on a '${identifierType}' with id null but some of the associated records were not loaded. Either make sure they are all loaded together with the parent record, or specify that the relationship is async (`belongsTo(<type>, { async: true, inverse: <inverse> })`)"
    package: "ember-data"
    versions: ">=5.8.0"
  - text: "You looked up the '${key} (source: ${name})' relationship on a '${identifierType}' with id null but some of the associated records were not loaded. Either make sure they are all loaded together with the parent record, or specify that the relationship is async ('hasMany(<type>, { async: true, inverse: <inverse> })')"
    package: "ember-data"
    versions: ">=5.8.0"
fixes:
  - kind: change-code
    steps: |
      Load them with the parent, or load them first.

      ```js
      model({ post_id }) {
        return this.store.findRecord("post", post_id, { include: "comments" });
      }
      ```

      Or set `async: true` for the relationship and `await` it.
---

`async: false` promises that the records are in the store already.
