---
title: "Some records are missing from a `findMany` response"
stage: runtime
messages:
  - text: "Ember Data expected to find records with the following ids in the adapter response but they were missing: ${missingRecords}"
    package: "ember-data"
    versions: ">=2.3.0 <3.2.0"
    note: "A warning."
  - text: 'Ember Data expected to find records with the following ids in the adapter response but they were missing: [ "${map}" ]'
    package: "ember-data"
    versions: ">=3.2.0 <4.7.0"
    note: "A warning."
  - text: 'Ember Data expected to find records with the following ids in the adapter response from findMany but they were missing: [ "${map}" ]'
    package: "ember-data"
    versions: ">=4.7.0"
    note: "A warning."
  - text: "adapter.findMany returned undefined, this was very likely a mistake"
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "Expected this adapter to implement findMany for coalescing"
    package: "ember-data"
    versions: ">=4.7.0"
fixes:
  - kind: change-code
    steps: |
      The server has to return every id in `?filter[id]=1,2,3`. If a record was deleted or the user may not see it, leave its id out of the relationship. Or turn the grouping off:

      ```js
      export default class extends JSONAPIAdapter {
        coalesceFindRequests = false;
      }
      ```
---

With `coalesceFindRequests`, ember-data asks for several records in one request.
