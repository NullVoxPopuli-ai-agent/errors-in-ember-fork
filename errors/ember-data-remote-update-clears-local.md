---
title: "Updates from the server change unsaved relationships in a new way"
stage: runtime
messages:
  - text: |-
      WarpDrive is changing the default semantics of updates to the remote state of relationships.

      The following local state was cleared from the <${identifierType}>.${key} hasMany relationship but will not be once this deprecation is resolved by opting into the new behavior:

      	Added: [${map}]
      	Removed: [${map}]
    package: "ember-data"
    versions: ">=5.6.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-relationship-remote-update-clearing-local-state`."
  - text: |-
      WarpDrive is changing the default semantics of updates to the remote state of relationships.

      The following local state was cleared from the <${identifierType}>.${key} belongsTo relationship but will not be once this deprecation is resolved:

      	Added: ${localStateLid}
      	Removed: ${existingStateLid}
    package: "ember-data"
    versions: ">=5.6.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-relationship-remote-update-clearing-local-state`."
  - text: |-
      WarpDrive is changing the default semantics of updates to the remote state of relationships.

      The following local state was cleared from the <${identifierType}>.${key} belongsTo relationship but will not be once this deprecation is resolved:

      	Added: ${localStateLid}
    package: "ember-data"
    versions: ">=5.6.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-relationship-remote-update-clearing-local-state`."
  - text: |-
      WarpDrive is changing the default semantics of updates to the remote state of relationships.

      The following local state was cleared from the <${identifierType}>.${key} belongsTo relationship but will not be once this deprecation is resolved:

      	Removed: ${existingStateLid}
    package: "ember-data"
    versions: ">=5.6.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-relationship-remote-update-clearing-local-state`."
  - text: |-
      WarpDrive is changing the default semantics of updates to the remote state of relationships.

      The following local state was cleared from the <${identifierType}>.${key} belongsTo relationship but will not be once this deprecation is resolved:
    package: "ember-data"
    versions: ">=5.6.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-relationship-remote-update-clearing-local-state`."
fixes:
  - kind: change-config
    steps: |
      Test that unsaved changes of a relationship may stay when new data arrives from the server. To throw them away as before, call `store.cache.rollbackRelationships(recordIdentifierFor(record))`. Then turn the old behavior off with `resetOnRemoteUpdate: false` on the relationship, or for the whole app with the build option that the guide names.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-relationship-remote-update-clearing-local-state
---

Attributes have always kept unsaved changes. Relationships did not, and are being made the same.
