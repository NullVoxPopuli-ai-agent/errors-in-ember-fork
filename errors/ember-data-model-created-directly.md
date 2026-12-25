---
title: "A model was made without the store"
stage: runtime
messages:
  - text: "You should not call `create` on a model. Instead, call `store.createRecord` with the attributes you would like to set."
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "Accessing schema information on Models without looking up the model via the store is deprecated. Use store.modelFor (or better Snapshots or the store.getSchemaDefinitionService() apis) instead."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-early-static`."
  - text: "Accessing schema information on Models without looking up the model via the store is disallowed."
    package: "ember-data"
    versions: ">=4.7.0"
  - text: "All elements of a hasMany relationship must be instances of DS.Model, you passed ${records}"
    package: "ember-data"
    versions: ">=2.3.0 <3.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "All elements of a hasMany relationship must be instances of Model, you passed ${map}"
    package: "ember-data"
    versions: ">=3.11.0"
  - text: "All elements of a hasMany relationship must be instances of Model, you passed $${record}"
    package: "ember-data"
    versions: ">=4.7.0"
  - text: "You passed a non ember-data managed record ${record} to store.deleteRecord. Ember Data store is not meant to manage non store records. This is not supported and will be removed"
    package: "ember-data"
    versions: ">=3.28.0 <4.2.0"
    note: "A deprecation warning, with the id `ember-data:delete-record-non-store`."
  - text: "You passed a non ember-data managed record ${record} to store.unloadRecord. Ember Data store is not meant to manage non store records. This is not supported and will be removed"
    package: "ember-data"
    versions: ">=3.28.0 <4.2.0"
    note: "A deprecation warning, with the id `ember-data:unload-record-non-store`."
fixes:
  - kind: change-code
    steps: |
      ```diff
      -const post = Post.create({ title: "Hello" });
      +const post = this.store.createRecord("post", { title: "Hello" });
      ```

      For the static methods of a model, get the class with `store.modelFor("post")`. A relationship takes only records from the store, not plain objects.
links:
  - title: "Deprecation guide: ember-data-deprecate-early-static"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-early-static
---

A record needs the store for its id, its state and its relationships.
