---
title: "`query` got one record, or `queryRecord` got a list"
stage: runtime
messages:
  - text: "The response to store.query is expected to be an array but it was a single record. Please wrap your response in an array or use `store.queryRecord` to query for a single record."
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "Expected the primary data returned by the serializer for a `queryRecord` response to be a single object or null but instead it was an array."
    package: "ember-data"
    versions: ">=2.6.0 <2.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Expected the primary data returned by the serializer for a 'queryRecord' response to be a single object or null but instead it was an array."
    package: "ember-data"
    versions: ">=2.13.0"
  - text: "The adapter returned an array for the primary data of a `queryRecord` response. This is deprecated as `queryRecord` should return a single record."
    package: "ember-data"
    versions: ">=2.6.0 <4.3.0"
    note: "A deprecation warning, with the id `ds.serializer.rest.queryRecord-array-response`."
  - text: "The adapter returned an array for the primary data of a `queryRecord` response. `queryRecord` should return a single record."
    package: "ember-data"
    versions: ">=4.3.0"
fixes:
  - kind: change-code
    steps: |
      Use `query` for a list and `queryRecord` for one record. If the server sends a list with one entry, take it out in the serializer:

      ```js
      normalizeQueryRecordResponse(store, schema, payload, id, requestType) {
        payload.data = payload.data[0] ?? null;
        return super.normalizeQueryRecordResponse(store, schema, payload, id, requestType);
      }
      ```
---

Both send the same kind of request, but they expect a different answer.
