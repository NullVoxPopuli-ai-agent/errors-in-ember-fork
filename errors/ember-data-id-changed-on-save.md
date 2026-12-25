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
fixes:
  - kind: change-code
    steps: |
      When a record is created, the server has to answer with its new `id`. When a record is updated, it has to answer with the same `id`, or with status 204 and no body. If the server uses another key, map it:

      ```js
      export default class extends JSONSerializer {
        primaryKey = "_id";
      }
      ```
---

The store finds records by their id. If an id changes, two objects would stand for one record.
