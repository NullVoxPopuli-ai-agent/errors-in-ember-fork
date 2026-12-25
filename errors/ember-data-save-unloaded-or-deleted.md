---
title: "A record was changed or saved after it was deleted or unloaded"
stage: runtime
messages:
  - text: "Cannot initiate a save request for an unloaded record: ${identifierLid}"
    package: "ember-data"
    versions: ">=4.5.0"
  - text: "Attempted to set '${key}' to '${value}' on the deleted record ${object}"
    package: "ember-data"
    versions: ">=3.2.0 <4.5.0"
  - text: "Attempted to set '${key}' on the deleted record ${object}"
    package: "ember-data"
    versions: ">=3.23.0 <5.3.13"
  - text: "Attempted to set '${key}' on the deleted record ${identifierType}:${identifierId} (${identifierLid})"
    package: "ember-data"
    versions: ">=5.3.13"
  - text: "Attempted to update the ${type} record, but the record has no id"
    package: "ember-data"
    versions: ">=4.0.0"
  - text: "Attempted to fetch the hasMany relationship for ${type}, but the record has no id"
    package: "ember-data"
    versions: ">=4.0.0"
  - text: "Attempted to fetch the belongsTo relationship for ${type}, but the record has no id"
    package: "ember-data"
    versions: ">=4.0.0"
  - text: "Attempted to delete the ${type} record, but the record has no id"
    package: "ember-data"
    versions: ">=4.0.0"
  - text: "Attempted to strip the url from the ${type} record for coalescing, but the record has no id"
    package: "ember-data"
    versions: ">=4.0.0"
fixes:
  - kind: change-code
    steps: |
      Do not change a record after `destroyRecord()`. Call `rollbackAttributes()` to bring back a record that is deleted but not saved. A new record has no id, so `reload()` and links to it work only after `save()`.
---

The store no longer tracks this record, or the server does not know it yet.
